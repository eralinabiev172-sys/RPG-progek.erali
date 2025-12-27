/* =========================================================
   Mini 2D RPG (Improved): bridges + real trade + bosses
   ========================================================= */

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const hintEl = document.getElementById("hint");
const hpBarFill = document.querySelector("#hpBar .barFill");
const xpBarFill = document.querySelector("#xpBar .barFill");
const hpTxt = document.getElementById("hpTxt");
const xpTxt = document.getElementById("xpTxt");
const lvlPill = document.getElementById("lvlPill");
const goldPill = document.getElementById("goldPill");

const langSel = document.getElementById("langSel");
const langLabel = document.getElementById("langLabel");

const backdrop = document.getElementById("panelBackdrop");
const invPanel = document.getElementById("invPanel");
const equipPanel = document.getElementById("equipPanel");
const skillsPanel = document.getElementById("skillsPanel");
const shopPanel = document.getElementById("shopPanel");

const invGrid = document.getElementById("invGrid");
const equipBox = document.getElementById("equipBox");
const skillsBox = document.getElementById("skillsBox");
const shopList = document.getElementById("shopList");

const invTitle = document.getElementById("invTitle");
const equipTitle = document.getElementById("equipTitle");
const skillsTitle = document.getElementById("skillsTitle");
const shopTitle = document.getElementById("shopTitle");

const dialog = document.getElementById("dialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogText = document.getElementById("dialogText");
const dialogBtns = document.getElementById("dialogBtns");

const mAction = document.getElementById("mAction");
const mSprint = document.getElementById("mSprint");
const mSave = document.getElementById("mSave");
const mInv = document.getElementById("mInv");
const mEquip = document.getElementById("mEquip");
const mSkills = document.getElementById("mSkills");

const shopExit = document.getElementById("shopExit");

document.querySelectorAll(".panelCloseBtn").forEach(b=>{
  b.addEventListener("click", ()=>closePanel());
});
shopExit.addEventListener("click", ()=>closePanel());

/* =========================
   i18n (RU / KY / EN)
   ========================= */
const I18N = {
  ru:{
    lang:"Язык",
    action:"Действие", sprint:"Спринт", save:"Сохранить", inv:"Инв", equip:"Экип", skills:"Навыки",
    close:"Закрыть", exit:"Выйти",
    inventory:"Инвентарь", equipment:"Экипировка", skillsTitle:"Навыки", shop:"Магазин",
    system:"Система", ok:"Ок",
    hint_pick:"E/Action — подобрать", hint_talk:"E/Action — поговорить", hint_shop:"E/Action — магазин",
    hint_fish:"E/Action — рыбачить", hint_mount:"E/Action — оседлать/слезть",
    notEnoughGold:"Не хватает золота.", invFull:"Инвентарь полный.",
    saved:"Сохранено.", noSave:"Сохранение не найдено.", loaded:"Загружено.",
    mountHorse:"Ты оседлал(а) лошадь! Sprint = рывок.", mountCamel:"Ты оседлал(а) верблюда! Sprint = рывок.",
    unmount:"Ты слез(ла).",
    fishing:"Рыбалка", waitFishing:"Подожди немного перед следующей попыткой.",
    invFullFish:"Инвентарь полный. Добыча сорвалась...",
    caught:"Ты поймал(а): ",
    questTitle:"Квест",
    questIntro:"Житель просит принести Реликвию из горного святилища.\nНайди Mountain Shrine в горах и возьми Relic.",
    questNeed:"Мне нужна Реликвия из гор. Принесёшь?",
    questDone:"Ого! Ты принёс(ла) Реликвию! Держи награду.",
    questProgress:"Квест активен: принеси Relic Жителю.",
    questCompleted:"Квест выполнен!",
    battle:"Бой",
    attack:"Атака", skill:"Навык", run:"Сбежать",
    victory:"Победа!", defeat:"Ты проиграл(а)...",
    runOk:"Ты сбежал(а).", runFail:"Побег не удался!",
    levelUp:"Уровень повышен! Теперь Lv.",
    vendorHello:"Добро пожаловать! Покупай или продавай.",
    buy:"Купить", sell:"Продать",
    sellAll:"Продать", buyBtn:"Купить",
    cantSell:"Нельзя продать.",
    golem:"Голем защищает деревню.",
    boss:"Босс",
  },
  ky:{
    lang:"Тил",
    action:"Аракет", sprint:"Чуркоо", save:"Сактоо", inv:"Инв", equip:"Экип", skills:"Көндүм",
    close:"Жабуу", exit:"Чыгуу",
    inventory:"Инвентарь", equipment:"Жабдык", skillsTitle:"Көндүмдөр", shop:"Дүкөн",
    system:"Система", ok:"Ок",
    hint_pick:"E/Action — алуу", hint_talk:"E/Action — сүйлөшүү", hint_shop:"E/Action — дүкөн",
    hint_fish:"E/Action — балык уулау", hint_mount:"E/Action — минүү/түшүү",
    notEnoughGold:"Алтын жетишпейт.", invFull:"Инвентарь толуп калды.",
    saved:"Сакталды.", noSave:"Сакталган оюн табылган жок.", loaded:"Жүктөлдү.",
    mountHorse:"Атка миндиң! Sprint = рывок.", mountCamel:"Верблюдга миндиң! Sprint = рывок.",
    unmount:"Түштүң.",
    fishing:"Балык уулоо", waitFishing:"Кийинки аракетке чейин бир аз күт.",
    invFullFish:"Инвентарь толо. Добыча кетти...",
    caught:"Кармадың: ",
    questTitle:"Квест",
    questIntro:"Жашоочу тоодогу ыйык жайдан Реликвия алып кел деп суранат.\nТоодон Mountain Shrine таап Relic ал.",
    questNeed:"Тоодогу Реликвия керек. Алып келесиңби?",
    questDone:"Реликвияны алып келипсиң! Мына сыйлык.",
    questProgress:"Квест: Relicти Жашоочуга алып кел.",
    questCompleted:"Квест бүттү!",
    battle:"Согуш",
    attack:"Чабуул", skill:"Көндүм", run:"Качуу",
    victory:"Жеңиш!", defeat:"Жеңилдиң...",
    runOk:"Качып кеттиң.", runFail:"Качуу болбой калды!",
    levelUp:"Деңгээл көтөрүлдү! Азыр Lv.",
    vendorHello:"Кош келиңиз! Сатып ал же сат.",
    buy:"Сатып алуу", sell:"Сатуу",
    sellAll:"Сатуу", buyBtn:"Сатып алуу",
    cantSell:"Сатууга болбойт.",
    golem:"Голем айыл коргойт.",
    boss:"Босс",
  },
  en:{
    lang:"Language",
    action:"Action", sprint:"Sprint", save:"Save", inv:"Inv", equip:"Equip", skills:"Skills",
    close:"Close", exit:"Exit",
    inventory:"Inventory", equipment:"Equipment", skillsTitle:"Skills", shop:"Shop",
    system:"System", ok:"OK",
    hint_pick:"E/Action — pick up", hint_talk:"E/Action — talk", hint_shop:"E/Action — shop",
    hint_fish:"E/Action — fish", hint_mount:"E/Action — mount/dismount",
    notEnoughGold:"Not enough gold.", invFull:"Inventory is full.",
    saved:"Saved.", noSave:"No save found.", loaded:"Loaded.",
    mountHorse:"Mounted a horse! Sprint = dash.", mountCamel:"Mounted a camel! Sprint = dash.",
    unmount:"Dismounted.",
    fishing:"Fishing", waitFishing:"Wait a bit before next try.",
    invFullFish:"Inventory full. Loot got away...",
    caught:"You caught: ",
    questTitle:"Quest",
    questIntro:"A villager asks you to bring a Relic from the Mountain Shrine.\nFind the Mountain Shrine in mountains and take the Relic.",
    questNeed:"I need the Relic from the mountains. Will you bring it?",
    questDone:"You brought the Relic! Here is your reward.",
    questProgress:"Quest active: bring Relic to the Villager.",
    questCompleted:"Quest completed!",
    battle:"Battle",
    attack:"Attack", skill:"Skill", run:"Run",
    victory:"Victory!", defeat:"You lost...",
    runOk:"You escaped.", runFail:"Escape failed!",
    levelUp:"Level Up! Now Lv.",
    vendorHello:"Welcome! Buy or sell.",
    buy:"Buy", sell:"Sell",
    sellAll:"Sell", buyBtn:"Buy",
    cantSell:"Can't sell this.",
    golem:"Golem protects the village.",
    boss:"Boss",
  }
};

let LANG = localStorage.getItem("rpg_lang") || "ru";
function t(k){ return (I18N[LANG] && I18N[LANG][k]) ? I18N[LANG][k] : (I18N.ru[k] || k); }
function setLang(newLang){
  LANG = (newLang==="ru"||newLang==="ky"||newLang==="en") ? newLang : "ru";
  localStorage.setItem("rpg_lang", LANG);
  applyLanguageToUI();
}
function applyLanguageToUI(){
  langLabel.textContent = t("lang") + ":";
  mAction.textContent = t("action");
  mSprint.textContent = t("sprint");
  mSave.textContent = t("save");
  mInv.textContent = t("inv");
  mEquip.textContent = t("equip");
  mSkills.textContent = t("skills");

  document.querySelectorAll(".panelCloseBtn").forEach(btn => btn.textContent = t("close"));
  shopExit.textContent = t("exit");

  invTitle.textContent = t("inventory");
  equipTitle.textContent = t("equipment");
  skillsTitle.textContent = t("skillsTitle");
  shopTitle.textContent = t("shop");

  langSel.value = LANG;
}
langSel.value = LANG;
langSel.addEventListener("change", ()=>setLang(langSel.value));

/* =========================
   Utils: seeded noise (fbm)
   ========================= */
function hash2(x,y,seed=1337){
  let n = (x*374761393 + y*668265263 + seed*144269) | 0;
  n = (n ^ (n >> 13)) | 0;
  n = Math.imul(n, 1274126177) | 0;
  n = (n ^ (n >> 16)) >>> 0;
  return n;
}
function rand2(x,y,seed=1337){
  return (hash2(x,y,seed) % 1000000) / 1000000;
}
function smoothNoise(x,y,seed){
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const fx = x - x0, fy = y - y0;
  const a = rand2(x0,y0,seed);
  const b = rand2(x0+1,y0,seed);
  const c = rand2(x0,y0+1,seed);
  const d = rand2(x0+1,y0+1,seed);
  const ab = a + (b-a)*fx;
  const cd = c + (d-c)*fx;
  return ab + (cd-ab)*fy;
}
function fbm(x,y,seed){
  let v=0, amp=0.5, freq=0.02;
  for(let i=0;i<4;i++){
    v += smoothNoise(x*freq, y*freq, seed+i*999)*amp;
    amp *= 0.5;
    freq *= 2;
  }
  return Math.max(0, Math.min(1, v));
}
function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }
function dist(ax,ay,bx,by){ const dx=ax-bx, dy=ay-by; return Math.hypot(dx,dy); }
function pick(arr, x,y, seed=900){
  if(!arr || !arr.length) return null;
  const i = Math.floor(rand2(x,y,seed) * arr.length);
  return arr[Math.max(0, Math.min(arr.length-1, i))];
}

/* =========================
   World & generation
   ========================= */
const TILE = 32;
const WORLD_W = 220;
const WORLD_H = 220;

const BIOME = { PLAINS:"plains", FOREST:"forest", MOUNTAIN:"mountain", DESERT:"desert" };
const TILETYPE = { GROUND:0, WATER:1, BRIDGE:2 };

const World = {
  biome: [],
  height: [],
  moisture: [],
  tiles: [],
  fish: [],
};

const objects = [];    // solid decor & structures
const npcs = [];       // village npcs
const mobs = [];       // peaceful + hostile + bosses
const drops = [];      // loot

const village = { x: 0, y: 0, w: 10*TILE, h: 8*TILE };

function mountainLevelBonus(tx,ty){
  const h = World.height[ty]?.[tx] ?? 0;
  if (h <= 0.72) return 0;
  const t0 = (h - 0.72) / (1.0 - 0.72);
  return Math.floor(t0 * 8);
}

function generateBiomes(){
  World.biome = Array.from({length:WORLD_H}, ()=>Array(WORLD_W).fill(BIOME.PLAINS));
  World.height = Array.from({length:WORLD_H}, ()=>Array(WORLD_W).fill(0));
  World.moisture = Array.from({length:WORLD_H}, ()=>Array(WORLD_W).fill(0));
  for(let y=0;y<WORLD_H;y++){
    for(let x=0;x<WORLD_W;x++){
      const h = fbm(x,y,101);
      const m = fbm(x,y,202);
      World.height[y][x]=h;
      World.moisture[y][x]=m;

      let b = BIOME.PLAINS;
      if (h > 0.72) b = BIOME.MOUNTAIN;
      if (b !== BIOME.MOUNTAIN && m < 0.28) b = BIOME.DESERT;
      if (b === BIOME.PLAINS && m > 0.62) b = BIOME.FOREST;

      World.biome[y][x]=b;
    }
  }
}

function carveRiversAndLakes(){
  World.tiles = Array.from({length:WORLD_H}, ()=>Array(WORLD_W).fill(TILETYPE.GROUND));
  World.fish  = Array.from({length:WORLD_H}, ()=>Array(WORLD_W).fill(false));

  // lakes
  for(let y=0;y<WORLD_H;y++){
    for(let x=0;x<WORLD_W;x++){
      const lake = fbm(x,y,303);
      if (lake > 0.83){
        World.tiles[y][x] = TILETYPE.WATER;
        World.fish[y][x] = true;
      }
    }
  }

  // horizontal rivers (2)
  for(let r=0;r<2;r++){
    let y = Math.floor((r+1)*WORLD_H/3);
    for(let x=0;x<WORLD_W;x++){
      y += Math.floor((fbm(x, y, 404+r*77)-0.5)*3);
      y = clamp(y, 5, WORLD_H-6);
      for(let w=-1; w<=1; w++){
        World.tiles[y+w][x] = TILETYPE.WATER;
        World.fish[y+w][x] = true;
      }
    }
  }
  // vertical river (1)
  for(let r=0;r<1;r++){
    let x = Math.floor((r+1)*WORLD_W/2);
    for(let y=0;y<WORLD_H;y++){
      x += Math.floor((fbm(x, y, 505+r*77)-0.5)*3);
      x = clamp(x, 6, WORLD_W-7);
      for(let w=-1; w<=1; w++){
        World.tiles[y][x+w] = TILETYPE.WATER;
        World.fish[y][x+w] = true;
      }
    }
  }
}

function placeObject(type, tx,ty, w=1,h=1, solid=true, data=null){
  objects.push({type, x:tx*TILE, y:ty*TILE, w:w*TILE, h:h*TILE, solid, data});
}
function placeTree(tx,ty){ placeObject("tree", tx,ty, 1,1.4, true); }
function placeRock(tx,ty){ placeObject("rock", tx,ty, 1,1, true); }
function placeCactus(tx,ty){ placeObject("cactus", tx,ty, 1,1.2, true); }

function generateNature(){
  objects.length = 0;

  for(let y=1;y<WORLD_H-1;y++){
    for(let x=1;x<WORLD_W-1;x++){
      if (World.tiles[y][x] !== TILETYPE.GROUND) continue;

      const b = World.biome[y][x];

      if (b === BIOME.MOUNTAIN){
        if (rand2(x,y,777) < 0.02) placeTree(x,y);
        if (rand2(x,y,778) < 0.12) placeRock(x,y);
        continue;
      }
      if (b === BIOME.DESERT){
        if (rand2(x,y,779) < 0.14) placeCactus(x,y);
        if (rand2(x,y,780) < 0.03) placeRock(x,y);
        continue;
      }
      if (b === BIOME.FOREST){
        if (rand2(x,y,781) < 0.18) placeTree(x,y);
        if (rand2(x,y,782) < 0.04) placeRock(x,y);
        continue;
      }
      // plains
      if (rand2(x,y,783) < 0.06) placeTree(x,y);
      if (rand2(x,y,784) < 0.02) placeRock(x,y);
    }
  }
}

/* --------- BRIDGES (FIXED) ---------
   Guarantee many bridges:
   - find river strips and place bridges every BRIDGE_STEP tiles
   - also place bridges near village later
------------------------------------ */
const BRIDGE_STEP = 18;

function isWater(ty,tx){
  if(tx<0||ty<0||tx>=WORLD_W||ty>=WORLD_H) return false;
  return World.tiles[ty][tx] === TILETYPE.WATER;
}
function canBridgeHorizontal(ty,tx){
  // bridge tile at (tx,ty) if water there and ground left/right
  if(!isWater(ty,tx)) return false;
  if(tx-2<0 || tx+2>=WORLD_W) return false;
  const leftOK  = World.tiles[ty][tx-2] === TILETYPE.GROUND && World.tiles[ty][tx-1] === TILETYPE.WATER;
  const rightOK = World.tiles[ty][tx+2] === TILETYPE.GROUND && World.tiles[ty][tx+1] === TILETYPE.WATER;
  return leftOK && rightOK;
}
function canBridgeVertical(ty,tx){
  if(!isWater(ty,tx)) return false;
  if(ty-2<0 || ty+2>=WORLD_H) return false;
  const upOK   = World.tiles[ty-2][tx] === TILETYPE.GROUND && World.tiles[ty-1][tx] === TILETYPE.WATER;
  const downOK = World.tiles[ty+2][tx] === TILETYPE.GROUND && World.tiles[ty+1][tx] === TILETYPE.WATER;
  return upOK && downOK;
}
function placeBridgeAt(ty,tx){
  World.tiles[ty][tx] = TILETYPE.BRIDGE;
}

function generateBridgesMany(){
  // sweep by columns: place vertical bridges
  for(let x=3; x<WORLD_W-3; x+=BRIDGE_STEP){
    for(let y=3; y<WORLD_H-3; y++){
      if(canBridgeVertical(y,x)){
        placeBridgeAt(y,x);
        // widen a bit (so it feels like a real bridge over 3-width water)
        if(isWater(y,x-1)) placeBridgeAt(y,x-1);
        if(isWater(y,x+1)) placeBridgeAt(y,x+1);
        break;
      }
    }
  }
  // sweep by rows: place horizontal bridges
  for(let y=3; y<WORLD_H-3; y+=BRIDGE_STEP){
    for(let x=3; x<WORLD_W-3; x++){
      if(canBridgeHorizontal(y,x)){
        placeBridgeAt(y,x);
        if(isWater(y-1,x)) placeBridgeAt(y-1,x);
        if(isWater(y+1,x)) placeBridgeAt(y+1,x);
        break;
      }
    }
  }

  // extra random bridges (more density)
  for(let y=3;y<WORLD_H-3;y++){
    for(let x=3;x<WORLD_W-3;x++){
      if(World.tiles[y][x]!==TILETYPE.WATER) continue;
      if(rand2(x,y,901)<0.010 && (canBridgeHorizontal(y,x) || canBridgeVertical(y,x))){
        placeBridgeAt(y,x);
      }
    }
  }
}

function findVillageSpot(){
  for(let tries=0; tries<2500; tries++){
    const tx = 20 + Math.floor(Math.random()*(WORLD_W-40));
    const ty = 20 + Math.floor(Math.random()*(WORLD_H-40));
    if (World.biome[ty][tx] !== BIOME.PLAINS) continue;

    let ok=true;
    for(let y=ty-6;y<ty+10;y++){
      for(let x=tx-6;x<tx+12;x++){
        if(World.tiles[y]?.[x]===TILETYPE.WATER) ok=false;
      }
    }
    if(!ok) continue;

    village.x = tx*TILE;
    village.y = ty*TILE;
    return {tx,ty};
  }
  village.x = 60*TILE; village.y = 60*TILE;
  return {tx:60,ty:60};
}

function generateStructures(){
  const {tx,ty} = findVillageSpot();

  // flatten area (no water)
  for(let y=ty-2;y<ty+12;y++){
    for(let x=tx-2;x<tx+16;x++){
      if (y<0||x<0||y>=WORLD_H||x>=WORLD_W) continue;
      if (World.tiles[y][x] === TILETYPE.WATER) World.tiles[y][x] = TILETYPE.GROUND;
      if (World.tiles[y][x] === TILETYPE.BRIDGE) World.tiles[y][x] = TILETYPE.GROUND;
    }
  }

  // houses / well
  placeObject("house", tx+2, ty+2, 3,2, true);
  placeObject("house", tx+8, ty+2, 3,2, true);
  placeObject("house", tx+2, ty+6, 3,2, true);
  placeObject("well",  tx+7, ty+6, 2,2, false);

  // NPCs
  npcs.length = 0;
  npcs.push({type:"trader", name:"Trader", x:(tx+12)*TILE, y:(ty+7)*TILE, w:TILE*0.9, h:TILE*0.9});
  npcs.push({type:"villager", name:"Villager", x:(tx+6)*TILE, y:(ty+9)*TILE, w:TILE*0.9, h:TILE*0.9});
  npcs.push({type:"golem", name:"Golem", x:(tx+13)*TILE, y:(ty+4)*TILE, w:TILE*1.05, h:TILE*1.05});

  // Place extra bridges near village (so you always can cross)
  // Search for nearby water and put bridges where possible
  const vtx = Math.floor(village.x/TILE)+7;
  const vty = Math.floor(village.y/TILE)+6;
  for(let r=4; r<=18; r++){
    for(let dy=-r; dy<=r; dy++){
      for(let dx=-r; dx<=r; dx++){
        const x=vtx+dx, y=vty+dy;
        if(x<2||y<2||x>=WORLD_W-2||y>=WORLD_H-2) continue;
        if(World.tiles[y][x]!==TILETYPE.WATER) continue;
        if(canBridgeHorizontal(y,x) || canBridgeVertical(y,x)){
          placeBridgeAt(y,x);
        }
      }
    }
  }

  // Mountain shrines/caves, Desert ruins/oasis
  for(let y=4;y<WORLD_H-4;y++){
    for(let x=4;x<WORLD_W-4;x++){
      const b = World.biome[y][x];
      if (World.tiles[y][x] !== TILETYPE.GROUND) continue;

      if (b === BIOME.MOUNTAIN){
        if (rand2(x,y,1202) < 0.0022) placeObject("mount_shrine", x,y, 2,2, true, {hasRelic:true});
        else if (rand2(x,y,1201) < 0.0028) placeObject("mount_cave", x,y, 2,2, true);
      }

      if (b === BIOME.DESERT){
        if (rand2(x,y,1203) < 0.0026) placeObject("desert_ruins", x,y, 3,2, true);
        else if (rand2(x,y,1204) < 0.0014){
          // oasis: water area
          for(let oy=-1; oy<=2; oy++){
            for(let ox=-1; ox<=2; ox++){
              World.tiles[y+oy][x+ox] = TILETYPE.WATER;
              World.fish[y+oy][x+ox] = true;
            }
          }
          placeObject("oasis", x,y, 3,3, false);
        }
      }
    }
  }
}

function rectOverlap(ax,ay,aw,ah, bx,by,bw,bh){
  return ax < bx+bw && ax+aw > bx && ay < by+bh && ay+ah > by;
}

function solidAtRect(rx,ry,rw,rh){
  // tile collision: water blocks, bridge passable
  const left = Math.floor(rx / TILE);
  const top  = Math.floor(ry / TILE);
  const right= Math.floor((rx+rw) / TILE);
  const bot  = Math.floor((ry+rh) / TILE);
  for(let ty=top; ty<=bot; ty++){
    for(let tx=left; tx<=right; tx++){
      if (tx<0||ty<0||tx>=WORLD_W||ty>=WORLD_H) return true;
      const t0 = World.tiles[ty][tx];
      if (t0 === TILETYPE.WATER) return true;
    }
  }
  // object solids
  for(const o of objects){
    if(!o.solid) continue;
    if (rectOverlap(rx,ry,rw,rh, o.x,o.y,o.w,o.h)) return true;
  }
  return false;
}

function buildWorld(){
  generateBiomes();
  carveRiversAndLakes();
  generateBridgesMany();     // IMPORTANT: many bridges
  generateNature();
  generateStructures();
  spawnAllMobsAndBosses();
}

/* =========================
   RPG data
   ========================= */
const ITEMS = {
  potion: {id:"potion", type:"consumable", name:{ru:"Зелье",ky:"Дары",en:"Potion"}, meta:{ru:"+30 HP",ky:"+30 HP",en:"+30 HP"}, price:20, sell:10},
  bread:  {id:"bread",  type:"consumable", name:{ru:"Хлеб",ky:"Нан",en:"Bread"}, meta:{ru:"+10 HP",ky:"+10 HP",en:"+10 HP"}, price:8, sell:4},
  fish:   {id:"fish",   type:"loot", name:{ru:"Рыба",ky:"Балык",en:"Fish"}, meta:{ru:"Добыча",ky:"Добыча",en:"Loot"}, price:6, sell:3},
  junk:   {id:"junk",   type:"loot", name:{ru:"Хлам",ky:"Таштанды",en:"Junk"}, meta:{ru:"Добыча",ky:"Добыча",en:"Loot"}, price:2, sell:1},
  pelt:   {id:"pelt",   type:"loot", name:{ru:"Шкура",ky:"Тери",en:"Pelt"}, meta:{ru:"Добыча",ky:"Добыча",en:"Loot"}, price:10, sell:5},
  relic:  {id:"relic",  type:"quest", name:{ru:"Реликвия",ky:"Реликвия",en:"Relic"}, meta:{ru:"Квест",ky:"Квест",en:"Quest"}, price:0, sell:0},
  sword:  {id:"sword",  type:"weapon", name:{ru:"Меч",ky:"Кылыч",en:"Sword"}, meta:{ru:"+4 ATK",ky:"+4 ATK",en:"+4 ATK"}, price:55, sell:25, stats:{atk:4}},
  staff:  {id:"staff",  type:"weapon", name:{ru:"Посох",ky:"Таяк",en:"Staff"}, meta:{ru:"+2 ATK +1 DEF",ky:"+2 ATK +1 DEF",en:"+2 ATK +1 DEF"}, price:60, sell:28, stats:{atk:2,def:1}},
  armor:  {id:"armor",  type:"armor", name:{ru:"Броня",ky:"Соот",en:"Armor"}, meta:{ru:"+3 DEF",ky:"+3 DEF",en:"+3 DEF"}, price:70, sell:33, stats:{def:3}},
};

const MOBS = {
  // hostile
  slime:{ id:"slime", hostile:true, baseLv:1, hp:18, atk:4, def:0, speed:0.8, drop:["junk"] },
  goblin:{ id:"goblin", hostile:true, baseLv:2, hp:26, atk:7, def:1, speed:1.0, drop:["junk","pelt"] },
  mountain_wolf:{ id:"mountain_wolf", hostile:true, baseLv:4, hp:36, atk:11, def:2, speed:1.15, drop:["pelt"] },
  rock_golemlet:{ id:"rock_golemlet", hostile:true, baseLv:6, hp:70, atk:14, def:4, speed:0.7, drop:["junk","pelt"] },
  scorpion:{ id:"scorpion", hostile:true, baseLv:3, hp:26, atk:8, def:1, speed:1.1, drop:["junk"] },
  sand_bandit:{ id:"sand_bandit", hostile:true, baseLv:5, hp:40, atk:12, def:2, speed:1.0, drop:["junk","pelt"] },

  // peaceful
  cow:{ id:"cow", hostile:false, baseLv:1, hp:18, atk:0, def:0, speed:0.75 },
  sheep:{ id:"sheep", hostile:false, baseLv:1, hp:14, atk:0, def:0, speed:0.85 },
  horse:{ id:"horse", hostile:false, baseLv:1, hp:40, atk:0, def:1, speed:1.0, mount:true, sprintBoost:1.45 },
  camel:{ id:"camel", hostile:false, baseLv:1, hp:46, atk:0, def:1, speed:0.95, mount:true, sprintBoost:1.35 },

  // bosses (hostile, big)
  forest_boss:{ id:"forest_boss", hostile:true, baseLv:8,  hp:240, atk:20, def:6, speed:0.75, drop:["pelt","pelt","sword"] },
  mountain_boss:{ id:"mountain_boss", hostile:true, baseLv:10, hp:320, atk:26, def:10, speed:0.65, drop:["armor","pelt"] },
  desert_boss:{ id:"desert_boss", hostile:true, baseLv:9,  hp:260, atk:24, def:7, speed:0.85, drop:["staff","pelt"] },
};

const SPAWN = {
  [BIOME.PLAINS]: { hostile:["slime"], peaceful:["cow","sheep","horse"] },
  [BIOME.FOREST]: { hostile:["slime","goblin"], peaceful:["cow","sheep","horse"] },
  [BIOME.MOUNTAIN]: { hostile:["mountain_wolf","rock_golemlet"], peaceful:[] },
  [BIOME.DESERT]: { hostile:["scorpion","sand_bandit"], peaceful:["camel"] },
};

/* =========================
   Player state
   ========================= */
const player = {
  x: 60*TILE, y: 60*TILE, w: 18, h: 18,
  baseSpeed: 125,
  gold: 60,
  level: 1,
  xp: 0,
  xpNext: 60,
  hpMax: 100,
  hp: 100,
  weapon: null,
  armor: null,
  inv: [],
  mount: null,
  quest: { active:false, completed:false },
};

function getItemName(id){
  const it = ITEMS[id];
  if(!it) return id;
  return it.name[LANG] || it.name.ru;
}
function getItemMeta(id){
  const it = ITEMS[id];
  if(!it) return "";
  return it.meta[LANG] || it.meta.ru;
}
function addItem(id, qty=1){
  const slot = player.inv.find(s=>s.id===id);
  if(slot){ slot.qty += qty; return true; }
  if(player.inv.length >= 18) return false;
  player.inv.push({id, qty});
  return true;
}
function removeItem(id, qty=1){
  const slot = player.inv.find(s=>s.id===id);
  if(!slot) return false;
  slot.qty -= qty;
  if(slot.qty <= 0) player.inv = player.inv.filter(s=>s!==slot);
  return true;
}

/* =========================
   UI panels + dialog
   ========================= */
let mode = "world"; // world | panel | dialog | battle
let openPanelId = null;

function openPanel(which){
  if(mode==="battle") return;
  mode="panel";
  openPanelId=which;
  backdrop.classList.remove("hidden");
  invPanel.classList.add("hidden");
  equipPanel.classList.add("hidden");
  skillsPanel.classList.add("hidden");
  shopPanel.classList.add("hidden");
  if(which==="inv"){ invPanel.classList.remove("hidden"); renderInv(); }
  if(which==="equip"){ equipPanel.classList.remove("hidden"); renderEquip(); }
  if(which==="skills"){ skillsPanel.classList.remove("hidden"); renderSkills(); }
  if(which==="shop"){ shopPanel.classList.remove("hidden"); renderShop(); }
  hintEl.textContent = "";
}
function closePanel(){
  if(mode!=="panel" && mode!=="dialog") return;
  mode="world";
  openPanelId=null;
  backdrop.classList.add("hidden");
  invPanel.classList.add("hidden");
  equipPanel.classList.add("hidden");
  skillsPanel.classList.add("hidden");
  shopPanel.classList.add("hidden");
  closeDialog();
}
function openDialog(title, textLines, buttons){
  mode="dialog";
  dialog.classList.remove("hidden");
  dialogTitle.textContent = title;
  dialogText.textContent = Array.isArray(textLines) ? textLines.join("\n") : String(textLines||"");
  dialogBtns.innerHTML="";
  (buttons||[{label:t("ok"), onClick:()=>closeDialog()}]).forEach(b=>{
    const btn=document.createElement("button");
    btn.textContent=b.label;
    btn.addEventListener("click", ()=>{
      if(b.onClick) b.onClick();
    });
    dialogBtns.appendChild(btn);
  });
}
function closeDialog(){
  dialog.classList.add("hidden");
  if(mode==="dialog") mode="world";
}

/* =========================
   Inventory / equipment / skills
   ========================= */
function renderInv(){
  invGrid.innerHTML="";
  const slots = 18;
  for(let i=0;i<slots;i++){
    const s = player.inv[i];
    const div = document.createElement("div");
    div.className="slot";
    if(!s){
      div.innerHTML = `<div class="slotTop"><div class="slotName">—</div><div class="slotQty"></div></div><div class="slotMeta"></div>`;
    }else{
      div.innerHTML = `<div class="slotTop"><div class="slotName">${getItemName(s.id)}</div><div class="slotQty">x${s.qty}</div></div>
                       <div class="slotMeta">${getItemMeta(s.id)}</div>`;
      div.addEventListener("click", ()=>useOrEquip(s.id));
    }
    invGrid.appendChild(div);
  }
}
function renderEquip(){
  equipBox.innerHTML="";
  const rows = [
    {k:"weapon", label:{ru:"Оружие",ky:"Курал",en:"Weapon"}},
    {k:"armor",  label:{ru:"Броня",ky:"Соот",en:"Armor"}},
    {k:"mount",  label:{ru:"Маунт",ky:"Маунт",en:"Mount"}},
  ];
  for(const r of rows){
    const div=document.createElement("div");
    div.className="rowCard";
    const name = r.k==="mount" ? (player.mount ? (player.mount.kind==="horse" ? "Horse" : "Camel") : "—") :
      (player[r.k] ? getItemName(player[r.k]) : "—");
    div.innerHTML = `<div><b>${(r.label[LANG]||r.label.ru)}:</b> ${name}</div>`;
    equipBox.appendChild(div);
  }
}
function renderSkills(){
  skillsBox.innerHTML="";
  const list = [
    {id:"power", name:{ru:"Силовой удар",ky:"Күч сокку",en:"Power Strike"}, meta:{ru:"+35% урона, -8 HP",ky:"+35% зыян, -8 HP",en:"+35% dmg, -8 HP"}},
    {id:"guard", name:{ru:"Защита",ky:"Коргонуу",en:"Guard"}, meta:{ru:"в бою: -20% входящего урона (пассив)",ky:"-20% зыян (пассив)",en:"-20% dmg taken (passive)"}},
  ];
  list.forEach(s=>{
    const div=document.createElement("div");
    div.className="rowCard";
    div.innerHTML = `<div><b>${(s.name[LANG]||s.name.ru)}</b><div class="hudSmall">${(s.meta[LANG]||s.meta.ru)}</div></div>`;
    skillsBox.appendChild(div);
  });
}
function useOrEquip(id){
  const it = ITEMS[id];
  if(!it) return;
  if(it.type==="consumable"){
    const heal = (id==="potion") ? 30 : 10;
    player.hp = Math.min(player.hpMax, player.hp + heal);
    removeItem(id,1);
    renderInv();
    updateHud();
    return;
  }
  if(it.type==="weapon"){ player.weapon = id; renderEquip(); return; }
  if(it.type==="armor"){ player.armor = id; renderEquip(); return; }
}

/* =========================
   Trading (BUY/SELL)
   ========================= */
let shopMode = "buy"; // buy | sell
const SHOP_GOODS = ["potion","bread","sword","armor","staff"];

function renderShop(){
  shopList.innerHTML = "";

  // Tabs
  const tabs = document.createElement("div");
  tabs.style.display="flex";
  tabs.style.gap="10px";
  tabs.style.marginBottom="10px";

  const buyBtn = document.createElement("button");
  buyBtn.className="exitBtn";
  buyBtn.textContent = t("buy");
  buyBtn.onclick = ()=>{ shopMode="buy"; renderShop(); };

  const sellBtn = document.createElement("button");
  sellBtn.className="exitBtn";
  sellBtn.textContent = t("sell");
  sellBtn.onclick = ()=>{ shopMode="sell"; renderShop(); };

  tabs.appendChild(buyBtn);
  tabs.appendChild(sellBtn);
  shopList.appendChild(tabs);

  if(shopMode==="buy"){
    SHOP_GOODS.forEach(id=>{
      const it=ITEMS[id];
      const row=document.createElement("div");
      row.className="shopItem";
      row.innerHTML = `<div>
        <div><b>${getItemName(id)}</b></div>
        <div class="meta">${getItemMeta(id)} · ${it.price} G</div>
      </div>`;
      const btn=document.createElement("button");
      btn.textContent = t("buyBtn");
      btn.addEventListener("click", ()=>buyItem(id));
      row.appendChild(btn);
      shopList.appendChild(row);
    });
  }else{
    // Sell items from inventory
    if(player.inv.length===0){
      const empty = document.createElement("div");
      empty.className="hudSmall";
      empty.textContent = "—";
      shopList.appendChild(empty);
      return;
    }
    player.inv.forEach(s=>{
      const it = ITEMS[s.id];
      const sellPrice = (it && typeof it.sell==="number") ? it.sell : 0;
      const row=document.createElement("div");
      row.className="shopItem";
      row.innerHTML = `<div>
        <div><b>${getItemName(s.id)}</b> x${s.qty}</div>
        <div class="meta">${getItemMeta(s.id)} · Sell: ${sellPrice} G</div>
      </div>`;
      const btn=document.createElement("button");
      btn.textContent = t("sellAll");
      btn.addEventListener("click", ()=>{
        if(!it || sellPrice<=0 || it.type==="quest"){
          openDialog(t("system"), [t("cantSell")], [{label:t("ok"), onClick:()=>closeDialog()}]);
          return;
        }
        // sell 1
        removeItem(s.id,1);
        player.gold += sellPrice;
        renderInv();
        renderShop();
        updateHud();
      });
      row.appendChild(btn);
      shopList.appendChild(row);
    });
  }
}

function buyItem(id){
  const it = ITEMS[id];
  if(player.gold < it.price){
    openDialog(t("system"), [t("notEnoughGold")], [{label:t("ok"), onClick:()=>closeDialog()}]);
    return;
  }
  const ok = addItem(id, 1);
  if(!ok){
    openDialog(t("system"), [t("invFull")], [{label:t("ok"), onClick:()=>closeDialog()}]);
    return;
  }
  player.gold -= it.price;
  renderInv();
  renderShop();
  updateHud();
}

/* =========================
   Save / Load
   ========================= */
function saveGame(){
  const data = {
    player: {
      x:player.x, y:player.y,
      gold:player.gold, level:player.level, xp:player.xp, xpNext:player.xpNext,
      hp:player.hp, hpMax:player.hpMax,
      weapon:player.weapon, armor:player.armor,
      inv:player.inv,
      mount:player.mount,
      quest:player.quest,
    },
    lang: LANG,
  };
  localStorage.setItem("mini_rpg_save", JSON.stringify(data));
  openDialog(t("system"), [t("saved")], [{label:t("ok"), onClick:()=>closeDialog()}]);
}
function loadGame(){
  const raw = localStorage.getItem("mini_rpg_save");
  if(!raw){
    openDialog(t("system"), [t("noSave")], [{label:t("ok"), onClick:()=>closeDialog()}]);
    return;
  }
  const data = JSON.parse(raw);
  if(data.lang) setLang(data.lang);
  Object.assign(player, data.player || {});
  openDialog(t("system"), [t("loaded")], [{label:t("ok"), onClick:()=>closeDialog()}]);
  updateHud();
}

/* =========================
   Spawning mobs + bosses
   ========================= */
function computeLevel(mobId, tx,ty){
  const m = MOBS[mobId];
  const base = m.baseLv || 1;
  const b = World.biome[ty][tx];
  const bonus = (b===BIOME.MOUNTAIN) ? mountainLevelBonus(tx,ty) : 0;
  return base + bonus;
}

function calcMobHP(id, lvl){
  const m=MOBS[id];
  const base = m.hp || 20;
  return Math.floor(base * (1 + (lvl-1)*0.18));
}

function makeMob(id, x,y, hostile, level, opts={}){
  const m = MOBS[id];
  const size = opts.big ? 34 : (id.includes("golem") ? 24 : 20);
  const hp = opts.hpOverride ?? calcMobHP(id, level||1);
  return {
    id,
    hostile: hostile ?? m.hostile,
    boss: !!opts.boss,
    name: opts.name || null,
    x,y, w:size, h:size,
    alive:true,
    level: level || 1,
    hpMax: hp,
    hp: hp,
    aiT: 0,
    dirX: 0,
    dirY: 0,
    flee: (!m.hostile && (id==="cow" || id==="sheep")),
  };
}

function spawnBosses(){
  // one boss per biome (not plains)
  const bosses = [
    {biome:BIOME.FOREST, id:"forest_boss", name:{ru:"Лесной тролль",ky:"Токой тролль",en:"Forest Troll"}},
    {biome:BIOME.MOUNTAIN, id:"mountain_boss", name:{ru:"Пиковый голем",ky:"Чоку голем",en:"Peak Golem"}},
    {biome:BIOME.DESERT, id:"desert_boss", name:{ru:"Король дюн",ky:"Кум падыша",en:"Dune King"}},
  ];

  for(const b0 of bosses){
    // find a suitable tile far from village
    let placed=false;
    for(let tries=0; tries<5000; tries++){
      const tx = 12 + Math.floor(Math.random()*(WORLD_W-24));
      const ty = 12 + Math.floor(Math.random()*(WORLD_H-24));
      if(World.biome[ty][tx] !== b0.biome) continue;
      if(World.tiles[ty][tx] !== TILETYPE.GROUND) continue;

      const px = tx*TILE, py = ty*TILE;
      if (rectOverlap(px,py,TILE,TILE, village.x-8*TILE, village.y-8*TILE, village.w+16*TILE, village.h+16*TILE)) continue;

      const lvl = computeLevel(b0.id, tx,ty);
      const name = b0.name[LANG] || b0.name.ru;
      const mob = makeMob(b0.id, tx*TILE+6, ty*TILE+6, true, lvl, {boss:true, big:true, name});
      mobs.push(mob);
      placed=true;
      break;
    }
    if(!placed){
      // fallback: place near edge
      const tx=20, ty=20;
      mobs.push(makeMob(b0.id, tx*TILE, ty*TILE, true, 10, {boss:true,big:true,name:b0.name[LANG]||b0.name.ru}));
    }
  }
}

function spawnAllMobsAndBosses(){
  mobs.length = 0;
  drops.length = 0;

  // scatter mobs
  for(let y=8; y<WORLD_H-8; y+=2){
    for(let x=8; x<WORLD_W-8; x+=2){
      if(World.tiles[y][x]!==TILETYPE.GROUND) continue;

      // avoid village area
      const px=x*TILE, py=y*TILE;
      if (rectOverlap(px,py,TILE,TILE, village.x-2*TILE, village.y-2*TILE, village.w+4*TILE, village.h+4*TILE)) continue;

      const b = World.biome[y][x];
      const table = SPAWN[b];
      if(!table) continue;

      if (rand2(x,y,2001) < 0.012){
        const id = pick(table.peaceful, x,y,2002);
        if(id){
          mobs.push(makeMob(id, x*TILE+6, y*TILE+6, false, computeLevel(id, x,y)));
        }
      }
      if (rand2(x,y,2003) < 0.012){
        const id = pick(table.hostile, x,y,2004);
        if(id){
          mobs.push(makeMob(id, x*TILE+6, y*TILE+6, true, computeLevel(id, x,y)));
        }
      }
    }
  }

  spawnBosses();
}

function spawnDrop(mob){
  const m=MOBS[mob.id];
  const dropPool = m.drop ? m.drop : ["junk"];
  const drop = dropPool[Math.floor(Math.random()*dropPool.length)];
  drops.push({ itemId: drop, x: mob.x+6, y: mob.y+6, w: 14, h: 14 });
}

/* =========================
   Fishing
   ========================= */
let lastFishAt = 0;
function doFishing(){
  const now = performance.now();
  if (now - lastFishAt < 900){
    openDialog(t("system"), [t("waitFishing")], [{label:t("ok"), onClick:()=>closeDialog()}]);
    return;
  }
  lastFishAt = now;

  const roll = Math.random();
  const itemId = (roll < 0.65) ? "fish" : (roll < 0.90 ? "junk" : "pelt");

  const ok = addItem(itemId,1);
  if(!ok){
    openDialog(t("system"), [t("invFullFish")], [{label:t("ok"), onClick:()=>closeDialog()}]);
    return;
  }
  renderInv();
  openDialog(t("fishing"), [t("caught") + getItemName(itemId)], [{label:t("ok"), onClick:()=>closeDialog()}]);
}

/* =========================
   Quest
   ========================= */
function talkVillager(){
  if(player.quest.completed){
    openDialog(t("questTitle"), [t("questCompleted")], [{label:t("ok"), onClick:()=>closeDialog()}]);
    return;
  }
  if(!player.quest.active){
    openDialog(t("questTitle"), [t("questIntro")], [
      {label:t("ok"), onClick:()=>{ player.quest.active=true; closeDialog(); }}
    ]);
    return;
  }
  const hasRelic = player.inv.some(s=>s.id==="relic");
  if(hasRelic){
    removeItem("relic",1);
    player.quest.completed=true;
    player.gold += 140;
    gainXP(110);
    renderInv();
    updateHud();
    openDialog(t("questTitle"), [t("questDone")], [{label:t("ok"), onClick:()=>closeDialog()}]);
  }else{
    openDialog(t("questTitle"), [t("questNeed")], [{label:t("ok"), onClick:()=>closeDialog()}]);
  }
}

/* =========================
   Combat
   ========================= */
let battle = null; // {mobRef, hp, hpMax, lv}
function mobDisplayName(id){
  const map = {
    slime:{ru:"Слизень",ky:"Слиз",en:"Slime"},
    goblin:{ru:"Гоблин",ky:"Гоблин",en:"Goblin"},
    mountain_wolf:{ru:"Горный волк",ky:"Тоолук карышкыр",en:"Mountain Wolf"},
    rock_golemlet:{ru:"Каменный голем",ky:"Таш голем",en:"Rock Golem"},
    scorpion:{ru:"Скорпион",ky:"Скорпион",en:"Scorpion"},
    sand_bandit:{ru:"Пустынный бандит",ky:"Чөл бандити",en:"Sand Bandit"},
    forest_boss:{ru:"Лесной тролль",ky:"Токой тролль",en:"Forest Troll"},
    mountain_boss:{ru:"Пиковый голем",ky:"Чоку голем",en:"Peak Golem"},
    desert_boss:{ru:"Король дюн",ky:"Кум падыша",en:"Dune King"},
  };
  const v = map[id];
  return v ? (v[LANG]||v.ru) : id;
}

function enterBattle(mob){
  mode = "battle";
  battle = {
    mobRef: mob,
    id: mob.id,
    lv: mob.level,
    hpMax: mob.hpMax ?? mob.hp,
    hp: mob.hp,
    boss: !!mob.boss,
  };
  showBattleDialog();
}
function playerStats(){
  let atk = 6 + Math.floor(player.level*0.8);
  let def = 1 + Math.floor(player.level*0.5);
  if(player.weapon && ITEMS[player.weapon]?.stats?.atk) atk += ITEMS[player.weapon].stats.atk;
  if(player.armor && ITEMS[player.armor]?.stats?.def) def += ITEMS[player.armor].stats.def;
  return {atk,def};
}
function mobStats(id, lv){
  const m = MOBS[id];
  let atk = m.atk + Math.floor(lv*0.7);
  let def = m.def + Math.floor(lv*0.4);
  return {atk,def};
}
function showBattleDialog(){
  const name = mobDisplayName(battle.id);
  const bossLine = battle.boss ? `(${t("boss")})` : "";
  openDialog(t("battle"), [
    `${name}  Lv.${battle.lv} ${bossLine}`,
    `HP: ${Math.floor(battle.hp)}/${battle.hpMax}`,
    "",
    `You: HP ${Math.floor(player.hp)}/${player.hpMax}`
  ], [
    {label:t("attack"), onClick:()=>battleAttack()},
    {label:t("skill"), onClick:()=>battleSkill()},
    {label:t("run"), onClick:()=>battleRun()},
  ]);
}

function enemyTurn(){
  if(!battle) return;
  const ps = playerStats();
  const ms = mobStats(battle.id, battle.lv);

  let dmg = Math.max(1, ms.atk - ps.def);
  dmg = Math.max(1, Math.floor(dmg * (0.85 + Math.random()*0.35)));

  // guard passive: -20%
  dmg = Math.floor(dmg * 0.80);

  player.hp -= dmg;
  if(player.hp <= 0){ battleLose(); return; }
  showBattleDialog();
}
function battleAttack(){
  if(!battle) return;
  const ps = playerStats();
  const ms = mobStats(battle.id, battle.lv);

  let dmg = Math.max(1, ps.atk - ms.def);
  dmg = Math.max(1, Math.floor(dmg * (0.85 + Math.random()*0.35)));

  battle.hp -= dmg;
  if(battle.hp <= 0){ battleWin(); return; }
  enemyTurn();
}
function battleSkill(){
  if(!battle) return;
  const ps = playerStats();
  const ms = mobStats(battle.id, battle.lv);

  let dmg = Math.max(1, ps.atk - ms.def);
  dmg = Math.floor(dmg * 1.35);
  battle.hp -= dmg;

  player.hp = Math.max(1, player.hp - 8);

  if(battle.hp <= 0){ battleWin(); return; }
  if(player.hp <= 0){ battleLose(); return; }
  enemyTurn();
}
function battleRun(){
  if(!battle) return;
  const chance = battle.boss ? 0.35 : 0.55;
  if(Math.random() < chance){
    openDialog(t("battle"), [t("runOk")], [{label:t("ok"), onClick:()=>{ battle=null; mode="world"; closeDialog(); }}]);
  }else{
    openDialog(t("battle"), [t("runFail")], [{label:t("ok"), onClick:()=>{ closeDialog(); enemyTurn(); }}]);
  }
}
function battleWin(){
  if(!battle) return;
  const mob = battle.mobRef;
  mob.alive = false;
  mob.hp = 0;

  // loot: bosses drop more
  spawnDrop(mob);
  if(mob.boss) spawnDrop(mob);

  gainXP(25 + battle.lv*12 + (mob.boss?80:0));
  player.gold += 6 + Math.floor(battle.lv*2) + (mob.boss?60:0);

  updateHud();
  openDialog(t("battle"), [t("victory")], [{label:t("ok"), onClick:()=>{ battle=null; mode="world"; closeDialog(); }}]);
}
function battleLose(){
  updateHud();
  openDialog(t("battle"), [t("defeat")], [{label:t("ok"), onClick:()=>{
    player.hp = player.hpMax;
    player.x = village.x + 6*TILE;
    player.y = village.y + 8*TILE;
    battle=null;
    mode="world";
    closeDialog();
    updateHud();
  }}]);
}

/* =========================
   XP / level
   ========================= */
function gainXP(amount){
  player.xp += amount;
  while(player.xp >= player.xpNext){
    player.xp -= player.xpNext;
    player.level++;
    player.xpNext = Math.floor(player.xpNext * 1.25 + 20);
    player.hpMax += 10;
    player.hp = player.hpMax;
    openDialog(t("system"), [t("levelUp") + player.level], [{label:t("ok"), onClick:()=>closeDialog()}]);
  }
}

/* =========================
   Controls
   ========================= */
const keys = {};
window.addEventListener("keydown", (e)=>{
  keys[e.key.toLowerCase()] = true;

  if(e.key === "Escape"){
    if(mode==="panel"||mode==="dialog") closePanel();
  }
  if(mode==="battle") return;

  if(e.key.toLowerCase()==="i") openPanel("inv");
  if(e.key.toLowerCase()==="k") openPanel("skills");
  if(e.key.toLowerCase()==="o") openPanel("equip");
  if(e.key.toLowerCase()==="s") saveGame();
  if(e.key.toLowerCase()==="l") loadGame();
  if(e.key.toLowerCase()==="e") doAction();
});
window.addEventListener("keyup", (e)=>{
  keys[e.key.toLowerCase()] = false;
});

mAction.addEventListener("click", ()=>doAction());
mInv.addEventListener("click", ()=>openPanel("inv"));
mEquip.addEventListener("click", ()=>openPanel("equip"));
mSkills.addEventListener("click", ()=>openPanel("skills"));
mSave.addEventListener("click", ()=>{ if(mode!=="battle") saveGame(); });

let sprintHeld = false;
mSprint.addEventListener("touchstart", ()=>{ sprintHeld=true; }, {passive:true});
mSprint.addEventListener("touchend", ()=>{ sprintHeld=false; }, {passive:true});
mSprint.addEventListener("mousedown", ()=>{ sprintHeld=true; });
mSprint.addEventListener("mouseup", ()=>{ sprintHeld=false; });

/* Virtual joystick */
const joyBase = document.getElementById("joyBase");
const joyKnob = document.getElementById("joyKnob");
let joyActive=false, joyId=null;
let joyVec = {x:0,y:0};

function setJoyKnob(nx,ny){
  const cx = 75, cy = 75;
  const maxR = 48;
  const dx = nx - cx;
  const dy = ny - cy;
  const d = Math.hypot(dx,dy);
  const k = (d>maxR) ? (maxR/d) : 1;
  const px = cx + dx*k;
  const py = cy + dy*k;
  joyKnob.style.left = (px - 28) + "px";
  joyKnob.style.top  = (py - 28) + "px";
  joyVec.x = (dx*k)/maxR;
  joyVec.y = (dy*k)/maxR;
}
function resetJoy(){
  joyKnob.style.left = "47px";
  joyKnob.style.top  = "47px";
  joyVec.x=0; joyVec.y=0;
}
joyBase.addEventListener("pointerdown", (e)=>{
  joyActive=true; joyId=e.pointerId;
  joyBase.setPointerCapture(joyId);
  const r = joyBase.getBoundingClientRect();
  setJoyKnob(e.clientX - r.left, e.clientY - r.top);
});
joyBase.addEventListener("pointermove", (e)=>{
  if(!joyActive || e.pointerId!==joyId) return;
  const r = joyBase.getBoundingClientRect();
  setJoyKnob(e.clientX - r.left, e.clientY - r.top);
});
joyBase.addEventListener("pointerup", (e)=>{
  if(e.pointerId!==joyId) return;
  joyActive=false; joyId=null;
  resetJoy();
});
joyBase.addEventListener("pointercancel", ()=>{
  joyActive=false; joyId=null;
  resetJoy();
});

/* =========================
   Camera
   ========================= */
const cam = { x:0, y:0 };
function updateCamera(){
  cam.x = player.x - canvas.width/2;
  cam.y = player.y - canvas.height/2;
  cam.x = clamp(cam.x, 0, WORLD_W*TILE - canvas.width);
  cam.y = clamp(cam.y, 0, WORLD_H*TILE - canvas.height);
}

/* =========================
   Interactions
   ========================= */
function nearFish(){
  const tx = Math.floor(player.x / TILE);
  const ty = Math.floor(player.y / TILE);
  for(let oy=-1; oy<=1; oy++){
    for(let ox=-1; ox<=1; ox++){
      const x=tx+ox, y=ty+oy;
      if(x<0||y<0||x>=WORLD_W||y>=WORLD_H) continue;
      if(World.tiles[y][x]===TILETYPE.WATER && World.fish[y][x]) return true;
    }
  }
  return false;
}

function doAction(){
  if(mode==="panel"||mode==="dialog"||mode==="battle") return;

  // pick drop
  for(let i=drops.length-1;i>=0;i--){
    const d = drops[i];
    if (dist(player.x,player.y, d.x,d.y) < 30){
      const ok = addItem(d.itemId,1);
      if(!ok){
        openDialog(t("system"), [t("invFull")], [{label:t("ok"), onClick:()=>closeDialog()}]);
        return;
      }
      drops.splice(i,1);
      renderInv();
      updateHud();
      return;
    }
  }

  // talk to npc
  for(const n of npcs){
    if(dist(player.x,player.y, n.x,n.y) < 34){
      if(n.type==="trader"){
        openDialog(t("shop"), [t("vendorHello")], [
          {label:t("shop"), onClick:()=>{ closeDialog(); shopMode="buy"; openPanel("shop"); }},
          {label:t("exit"), onClick:()=>closeDialog()},
        ]);
        return;
      }
      if(n.type==="villager"){ talkVillager(); return; }
      if(n.type==="golem"){
        openDialog("Golem", [t("golem")], [{label:t("ok"), onClick:()=>closeDialog()}]);
        return;
      }
    }
  }

  // mount/dismount
  for(const m of mobs){
    if(!m.alive) continue;
    const md=MOBS[m.id];
    if(!md.mount) continue;
    if(dist(player.x,player.y, m.x,m.y) < 32){
      if(player.mount){
        player.mount = null;
        openDialog(t("system"), [t("unmount")], [{label:t("ok"), onClick:()=>closeDialog()}]);
      }else{
        player.mount = {kind:m.id, sprintBoost: md.sprintBoost || 1.35};
        openDialog(t("system"), [m.id==="camel" ? t("mountCamel") : t("mountHorse")], [{label:t("ok"), onClick:()=>closeDialog()}]);
      }
      renderEquip();
      return;
    }
  }

  // fishing
  if (nearFish()){
    doFishing();
    return;
  }

  // relic from shrine
  for(const o of objects){
    if(o.type==="mount_shrine" && o.data?.hasRelic){
      if(dist(player.x,player.y, o.x+o.w/2, o.y+o.h/2) < 48){
        const ok = addItem("relic",1);
        if(!ok){
          openDialog(t("system"), [t("invFull")], [{label:t("ok"), onClick:()=>closeDialog()}]);
          return;
        }
        o.data.hasRelic = false;
        renderInv();
        openDialog(t("system"), [getItemName("relic") + " +1"], [{label:t("ok"), onClick:()=>closeDialog()}]);
        return;
      }
    }
  }
}

/* =========================
   Game loop movement + AI
   ========================= */
let lastT = performance.now();

function update(dt){
  if(mode==="panel"||mode==="dialog"||mode==="battle"){
    updateCamera();
    updateHud();
    return;
  }

  // input
  let ix=0, iy=0;
  if(keys["w"]||keys["arrowup"]) iy -= 1;
  if(keys["s"]||keys["arrowdown"]) iy += 1;
  if(keys["a"]||keys["arrowleft"]) ix -= 1;
  if(keys["d"]||keys["arrowright"]) ix += 1;

  ix += joyVec.x;
  iy += joyVec.y;

  const mag = Math.hypot(ix,iy);
  if(mag>1e-6){ ix/=Math.max(1,mag); iy/=Math.max(1,mag); }

  const sprintKey = keys["shift"] || sprintHeld;
  let speed = player.baseSpeed;
  if(sprintKey){
    let mult = 1.35;
    if(player.mount) mult = player.mount.sprintBoost || 1.35;
    speed *= mult;
  }

  const nx = player.x + ix*speed*dt;
  const ny = player.y + iy*speed*dt;

  if(!solidAtRect(nx, player.y, player.w, player.h)) player.x = nx;
  if(!solidAtRect(player.x, ny, player.w, player.h)) player.y = ny;

  player.x = clamp(player.x, 0, WORLD_W*TILE - player.w);
  player.y = clamp(player.y, 0, WORLD_H*TILE - player.h);

  updateMobs(dt);
  golemDefense(dt);

  // collision with hostile -> battle
  for(const m of mobs){
    if(!m.alive || !m.hostile) continue;
    if(rectOverlap(player.x,player.y,player.w,player.h, m.x,m.y,m.w,m.h)){
      enterBattle(m);
      return;
    }
  }

  updateCamera();
  updateHud();
}

function updateMobs(dt){
  const px=player.x, py=player.y;

  for(const m of mobs){
    if(!m.alive) continue;

    const base = MOBS[m.id];
    const sp = (base.speed||1.0) * (m.boss ? 60 : 70);

    m.aiT -= dt;
    if(m.aiT <= 0){
      m.aiT = 0.8 + Math.random()*1.2;
      m.dirX = (Math.random()*2-1);
      m.dirY = (Math.random()*2-1);
      const mm = Math.hypot(m.dirX,m.dirY);
      if(mm>1e-6){ m.dirX/=mm; m.dirY/=mm; }
    }

    if(m.flee){
      const d = dist(px,py, m.x,m.y);
      if(d < 120){
        const dx = (m.x - px);
        const dy = (m.y - py);
        const dd = Math.hypot(dx,dy)||1;
        m.dirX = dx/dd;
        m.dirY = dy/dd;
      }
    }

    if(m.hostile){
      const d = dist(px,py, m.x,m.y);
      const chase = m.boss ? 320 : 220;
      if(d < chase){
        const dx = (px - m.x);
        const dy = (py - m.y);
        const dd = Math.hypot(dx,dy)||1;
        m.dirX = dx/dd;
        m.dirY = dy/dd;
      }
    }

    const nx = m.x + m.dirX*sp*dt;
    const ny = m.y + m.dirY*sp*dt;

    if(!solidAtRect(nx, m.y, m.w, m.h)) m.x = nx;
    if(!solidAtRect(m.x, ny, m.w, m.h)) m.y = ny;

    m.x = clamp(m.x, 0, WORLD_W*TILE - m.w);
    m.y = clamp(m.y, 0, WORLD_H*TILE - m.h);
  }
}

function golemDefense(dt){
  const golem = npcs.find(n=>n.type==="golem");
  if(!golem) return;
  const gx=golem.x, gy=golem.y;

  for(const m of mobs){
    if(!m.alive || !m.hostile) continue;
    const dv = dist(m.x,m.y, village.x+village.w/2, village.y+village.h/2);
    if(dv < 180){
      m.hp -= (10*dt);
      if(m.hp <= 0){
        m.alive=false;
        spawnDrop(m);
      }
    }
    const dg = dist(m.x,m.y,gx,gy);
    if(dg < 150){
      m.hp -= (14*dt);
      if(m.hp <= 0){
        m.alive=false;
        spawnDrop(m);
      }
    }
  }
}

/* =========================
   HUD / hints
   ========================= */
function updateHud(){
  hpBarFill.style.width = (player.hp/player.hpMax*100).toFixed(1)+"%";
  xpBarFill.style.width = (player.xp/player.xpNext*100).toFixed(1)+"%";
  hpTxt.textContent = `HP ${Math.floor(player.hp)}/${player.hpMax}`;
  xpTxt.textContent = `XP ${player.xp}/${player.xpNext}`;
  lvlPill.textContent = `Lv.${player.level}`;
  goldPill.textContent = `Gold: ${player.gold}`;

  hintEl.textContent = "";
  if(mode!=="world") return;

  if(player.quest.active && !player.quest.completed){
    hintEl.textContent = t("questProgress");
  }

  for(const d of drops){
    if(dist(player.x,player.y, d.x,d.y) < 30){
      hintEl.textContent = t("hint_pick");
      return;
    }
  }
  for(const n of npcs){
    if(dist(player.x,player.y, n.x,n.y) < 34){
      hintEl.textContent = (n.type==="trader") ? t("hint_shop") : t("hint_talk");
      return;
    }
  }
  for(const m of mobs){
    if(!m.alive) continue;
    const md=MOBS[m.id];
    if(md.mount && dist(player.x,player.y, m.x,m.y) < 34){
      hintEl.textContent = t("hint_mount");
      return;
    }
  }
  if(nearFish()){
    hintEl.textContent = t("hint_fish");
    return;
  }
}

/* =========================
   Rendering
   ========================= */
function inView(x,y,w,h){
  return x+w > cam.x && y+h > cam.y && x < cam.x+canvas.width && y < cam.y+canvas.height;
}

function drawGroundTile(tx,ty){
  const b = World.biome[ty][tx];
  const t0 = World.tiles[ty][tx];

  const x = tx*TILE - cam.x;
  const y = ty*TILE - cam.y;

  function fill(r,g,b,a){ ctx.fillStyle = `rgba(${r},${g},${b},${a})`; ctx.fillRect(x,y,TILE,TILE); }

  if(t0 === TILETYPE.WATER){
    fill(40, 65, 95, 0.85);
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(x+4,y+6, 10,2);
    ctx.fillRect(x+16,y+18, 12,2);
    return;
  }
  if(t0 === TILETYPE.BRIDGE){
    fill(125, 98, 58, 0.90);
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.fillRect(x+3,y+4,TILE-6,2);
    ctx.fillRect(x+3,y+TILE-6,TILE-6,2);
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(x+6,y+10,TILE-12,1);
    return;
  }

  if (b===BIOME.MOUNTAIN) fill(105, 110, 120, 0.70);
  else if (b===BIOME.DESERT) fill(135, 120, 80, 0.65);
  else if (b===BIOME.FOREST) fill(70, 100, 70, 0.60);
  else fill(85, 105, 80, 0.60);

  ctx.fillStyle = "rgba(255,255,255,0.03)";
  ctx.fillRect(x+6,y+10, 2,2);
}

function drawObject(o){
  const x = o.x - cam.x;
  const y = o.y - cam.y;
  if(!inView(o.x,o.y,o.w,o.h)) return;

  ctx.save();
  if(o.type==="tree"){
    ctx.fillStyle="rgba(30,65,35,0.95)";
    ctx.fillRect(x+6,y+6, o.w-12, o.h-12);
    ctx.fillStyle="rgba(80,55,30,0.9)";
    ctx.fillRect(x+o.w/2-4, y+o.h-12, 8, 12);
  }else if(o.type==="rock"){
    ctx.fillStyle="rgba(150,150,160,0.75)";
    ctx.fillRect(x+6,y+6, o.w-12, o.h-12);
  }else if(o.type==="cactus"){
    ctx.fillStyle="rgba(50,120,70,0.9)";
    ctx.fillRect(x+10,y+6, o.w-20, o.h-12);
    ctx.fillRect(x+6,y+18, 8, 10);
    ctx.fillRect(x+o.w-14,y+18, 8, 10);
  }else if(o.type==="house"){
    ctx.fillStyle="rgba(160,120,90,0.85)";
    ctx.fillRect(x,y,o.w,o.h);
    ctx.fillStyle="rgba(0,0,0,0.25)";
    ctx.fillRect(x+8,y+8,o.w-16,o.h-16);
  }else if(o.type==="well"){
    ctx.fillStyle="rgba(140,140,150,0.75)";
    ctx.fillRect(x,y,o.w,o.h);
    ctx.fillStyle="rgba(40,65,95,0.80)";
    ctx.fillRect(x+6,y+6,o.w-12,o.h-12);
  }else if(o.type==="mount_shrine"){
    ctx.fillStyle="rgba(180,180,190,0.80)";
    ctx.fillRect(x,y,o.w,o.h);
    ctx.fillStyle="rgba(0,0,0,0.22)";
    ctx.fillRect(x+8,y+8,o.w-16,o.h-16);
    if(o.data?.hasRelic){
      ctx.fillStyle="rgba(255,255,255,0.35)";
      ctx.fillRect(x+o.w/2-4,y+o.h/2-8, 8, 16);
    }
  }else if(o.type==="mount_cave"){
    ctx.fillStyle="rgba(120,120,130,0.85)";
    ctx.fillRect(x,y,o.w,o.h);
    ctx.fillStyle="rgba(0,0,0,0.45)";
    ctx.fillRect(x+8,y+10,o.w-16,o.h-20);
  }else if(o.type==="desert_ruins"){
    ctx.fillStyle="rgba(170,150,110,0.75)";
    ctx.fillRect(x,y,o.w,o.h);
    ctx.fillStyle="rgba(0,0,0,0.22)";
    ctx.fillRect(x+10,y+10,o.w-20,o.h-20);
  }else if(o.type==="oasis"){
    ctx.fillStyle="rgba(255,255,255,0.06)";
    ctx.fillRect(x,y,o.w,o.h);
  }
  ctx.restore();
}

function drawNPC(n){
  if(!inView(n.x,n.y,n.w,n.h)) return;
  const x=n.x-cam.x, y=n.y-cam.y;
  ctx.save();
  if(n.type==="trader") ctx.fillStyle="rgba(200,180,90,0.95)";
  else if(n.type==="villager") ctx.fillStyle="rgba(190,140,160,0.95)";
  else ctx.fillStyle="rgba(180,180,200,0.95)";
  ctx.fillRect(x,y,n.w,n.h);

  ctx.font="12px system-ui";
  ctx.textAlign="center";
  ctx.textBaseline="bottom";
  ctx.fillStyle="rgba(0,0,0,0.55)";
  const label = n.type==="golem" ? "Golem" : (n.type==="trader" ? "Trader" : "Villager");
  const w = ctx.measureText(label).width + 10;
  ctx.fillRect(x+n.w/2-w/2, y-20, w, 16);
  ctx.fillStyle="#fff";
  ctx.fillText(label, x+n.w/2, y-6);
  ctx.restore();
}

function drawMob(m){
  if(!m.alive) return;
  if(!inView(m.x,m.y,m.w,m.h)) return;
  const x=m.x-cam.x, y=m.y-cam.y;

  ctx.save();
  if(m.boss){
    ctx.fillStyle="rgba(240,140,70,0.95)";
  }else if(m.hostile){
    ctx.fillStyle="rgba(210,90,90,0.95)";
  }else{
    if(m.id==="horse") ctx.fillStyle="rgba(180,180,180,0.95)";
    else if(m.id==="camel") ctx.fillStyle="rgba(185,155,95,0.95)";
    else ctx.fillStyle="rgba(120,180,140,0.95)";
  }
  ctx.fillRect(x,y,m.w,m.h);

  // label + hp bar for bosses; level label for hostile
  if(m.hostile){
    const label = `Lv.${m.level}`;
    ctx.font="12px system-ui";
    ctx.textAlign="center";
    ctx.textBaseline="bottom";

    const nameLine = m.boss ? (mobDisplayName(m.id) + ` (${t("boss")})`) : "";
    const showName = m.boss;

    const tag = showName ? nameLine : label;
    const tw = ctx.measureText(tag).width + 10;

    ctx.fillStyle="rgba(0,0,0,0.55)";
    ctx.fillRect(x+m.w/2-tw/2, y-34, tw, 16);
    ctx.fillStyle="#fff";
    ctx.fillText(tag, x+m.w/2, y-20);

    if(!m.boss){
      const tw2 = ctx.measureText(label).width + 10;
      ctx.fillStyle="rgba(0,0,0,0.55)";
      ctx.fillRect(x+m.w/2-tw2/2, y-18, tw2, 16);
      ctx.fillStyle="#fff";
      ctx.fillText(label, x+m.w/2, y-4);
    }else{
      // HP bar
      const bw = 64;
      const bh = 6;
      const hpPct = clamp(m.hp / (m.hpMax||m.hp), 0, 1);
      ctx.fillStyle="rgba(0,0,0,0.55)";
      ctx.fillRect(x+m.w/2-bw/2, y-16, bw, bh);
      ctx.fillStyle="rgba(255,255,255,0.70)";
      ctx.fillRect(x+m.w/2-bw/2, y-16, bw*hpPct, bh);
    }
  }

  ctx.restore();
}

function drawDrop(d){
  if(!inView(d.x,d.y,d.w,d.h)) return;
  const x=d.x-cam.x, y=d.y-cam.y;
  ctx.save();
  ctx.fillStyle="rgba(255,255,255,0.85)";
  ctx.fillRect(x,y,d.w,d.h);
  ctx.restore();
}

function drawPlayer(){
  const x=player.x-cam.x, y=player.y-cam.y;
  ctx.save();
  ctx.fillStyle="rgba(255,255,255,0.95)";
  ctx.fillRect(x,y, player.w, player.h);

  if(player.mount){
    ctx.fillStyle="rgba(255,255,255,0.18)";
    ctx.fillRect(x-4,y-4, player.w+8, player.h+8);
  }
  ctx.restore();
}

function render(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  const startX = Math.floor(cam.x / TILE) - 2;
  const startY = Math.floor(cam.y / TILE) - 2;
  const endX = startX + Math.ceil(canvas.width / TILE) + 4;
  const endY = startY + Math.ceil(canvas.height / TILE) + 4;

  for(let ty=startY; ty<endY; ty++){
    for(let tx=startX; tx<endX; tx++){
      if(tx<0||ty<0||tx>=WORLD_W||ty>=WORLD_H) continue;
      drawGroundTile(tx,ty);
    }
  }

  for(const o of objects) drawObject(o);
  for(const d of drops) drawDrop(d);
  for(const n of npcs) drawNPC(n);
  for(const m of mobs) drawMob(m);
  drawPlayer();

  // debug text
  ctx.save();
  ctx.fillStyle="rgba(255,255,255,0.65)";
  ctx.font="12px system-ui";
  const tx = Math.floor(player.x/TILE), ty = Math.floor(player.y/TILE);
  const b = World.biome[ty]?.[tx] || BIOME.PLAINS;
  ctx.fillText(`Biome: ${b}`, 12, canvas.height-12);
  ctx.restore();
}

/* =========================
   Main loop
   ========================= */
function loop(tnow){
  const dt = Math.min(0.033, (tnow-lastT)/1000);
  lastT = tnow;
  update(dt);
  render();
  requestAnimationFrame(loop);
}

/* =========================
   Start
   ========================= */
function init(){
  applyLanguageToUI();
  buildWorld();

  // start near village
  player.x = village.x + 6*TILE;
  player.y = village.y + 8*TILE;

  // starter
  addItem("bread", 2);
  addItem("potion", 1);

  updateCamera();
  updateHud();
  renderInv();
  renderEquip();
  renderSkills();

  requestAnimationFrame(loop);
}
init();