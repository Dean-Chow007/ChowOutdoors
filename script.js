const HIKES=[
{n:"Rattlesnake Ledge",mi:4,gain:1160,alt:1700,days:1,note:"Popular and crowded; start early on weekends."},
{n:"Mount Si",mi:8,gain:3150,alt:3900,days:1,note:"Steep and rocky; the upper trail can ice over in cold snaps."},
{n:"Mount Pilchuck",mi:5.4,gain:2300,alt:5300,days:1,note:"The final scramble to the lookout is rocky and can be icy early and late in the season."},
{n:"Skyline Trail, Mt. Rainier",mi:5.5,gain:1700,alt:6800,days:1,note:"Snow lingers into July; winter road access to Paradise may require tire chains."},
{n:"Mount St. Helens Summit",mi:10,gain:4500,alt:8330,days:1,note:"Summit climbs require a permit; check current rules before you go."},
{n:"Enchantments Core Zone",mi:19,gain:4500,alt:7800,days:2,note:"Overnight permits are by lottery; check recreation.gov."},
{n:"Camp Muir, Mt. Rainier",mi:9,gain:4600,alt:10080,days:1,permSnow:1,note:"The route is the Muir Snowfield, which has snow year-round. Roped glacier travel begins beyond Camp Muir."},
{n:"Easton Glacier, Mt. Baker",mi:14,gain:6700,alt:10781,days:2,glacier:1,note:"Roped glacier travel with crevasse hazards. Go with experienced partners or a guide."}];

const BOOTS={
trail:{n:"Trail shoes / trail runners",d:"Light and breathable, for dry summer trails",w:1.6,p:130},
hike:{n:"Waterproof hiking boots",d:"Stiff midsole and ankle support; works with microspikes",w:2.5,p:180},
winter:{n:"Insulated waterproof winter boots",d:"Warmer boots for cold, snowy trails",w:3.3,p:220},
mount:{n:"Mountaineering boots (B2/B3)",d:"Stiff, insulated and welted to take step-in crampons; needed for glacier travel",w:4.2,p:500}};

const GEAR=[
{n:"Daypack (25–35 L)",d:"Hip belt and room for layers",w:1.8,p:90,t:c=>c.d==1&&!c.alpine},
{n:"Alpine climbing pack (35–45 L)",d:"Ice-axe loops and a slim profile",w:2.8,p:170,t:c=>c.d==1&&c.alpine},
{n:"Backpacking pack (50–65 L)",d:"Supportive hip belt for multi-day loads",w:3.5,p:200,t:c=>c.d>1&&!c.glacier},
{n:"Mountaineering pack (50–60 L)",d:"Ice-axe loops, rope strap and a slim profile",w:3.8,p:260,t:c=>c.d>1&&c.glacier},
{n:"Headlamp",d:"Plus spare batteries",w:.2,p:30,t:c=>1},
{n:"First-aid kit",d:"Include blister care and an emergency blanket",w:.5,p:25,t:c=>1},
{n:"Map, compass and offline GPS app",d:"Download maps before you lose service",w:.3,p:20,t:c=>1},
{n:"Sunglasses and SPF 30+ sunscreen",d:"Category 2–3 lenses",w:.4,p:30,t:c=>!c.snow},
{n:"Glacier glasses and SPF 50 sunscreen",d:"Category 4 lenses with side shields; snow glare is intense",w:.5,p:60,t:c=>c.snow},
{n:"Shorts",d:"Quick-dry, with a bit of stretch",w:.4,p:40,worn:1,t:c=>c.hot},
{n:"Moisture-wicking T-shirt",d:"Synthetic or merino",w:.3,p:30,worn:1,t:c=>c.hot},
{n:"Sun hat",d:"Wide brim or cap with neck cover",w:.2,p:25,t:c=>c.hot},
{n:"Softshell hiking pants",d:"Water-resistant and stretchy",w:.9,p:80,worn:1,t:c=>!c.hot},
{n:"Base layer top (merino or synthetic)",d:"Midweight, long sleeve",w:.5,p:60,t:c=>!c.hot},
{n:"Lightweight synthetic puffy jacket",d:"Stays warm if it gets damp",w:.9,p:150,t:c=>!c.hot&&c.s!="winter"},
{n:"Insulated parka (800-fill down or synthetic)",d:"Warm layer for stops and summit winds",w:1.8,p:280,t:c=>c.s=="winter"},
{n:"Light fleece gloves and beanie",d:"For cool mornings and breezy ridges",w:.4,p:40,t:c=>!c.hot&&!c.snow},
{n:"Insulated waterproof gloves and liner gloves",d:"Bring a spare pair for snow travel",w:.7,p:100,t:c=>c.snow},
{n:"Warm hat or balaclava",d:"Fits under a helmet if you carry one",w:.2,p:30,t:c=>c.snow},
{n:"Waterproof-breathable rain shell (Gore-Tex or similar)",d:"Hooded, with pit zips",w:1,p:180,t:c=>c.rain||c.s!="summer"},
{n:"Rain pants",d:"Packable, side zips so they fit over boots",w:.6,p:90,t:c=>c.rain&&!c.hot},
{n:"Microspikes (traction chains)",d:"For packed snow and ice on trails; not for steep or soft snow",w:.9,p:70,t:c=>c.spikes},
{n:"Strap-on crampons (10–12 point, steel or hybrid)",d:"Fits stiff hiking or mountaineering boots; good for steep snow like Mount St. Helens or the Muir Snowfield",w:1.9,p:150,t:c=>c.crampon=="strap"},
{n:"Technical step-in crampons (12-point, steel)",d:"Needs welted mountaineering boots; anti-balling plates help in wet snow",w:2.2,p:220,t:c=>c.crampon=="tech"},
{n:"Walking ice axe (65–70 cm, straight shaft)",d:"For self-arrest on snow slopes; practice the technique first",w:1,p:80,t:c=>c.axe=="walk"},
{n:"Mountaineering ice axe (60–70 cm, light technical)",d:"Slightly curved shaft for self-arrest and glacier travel",w:1.1,p:110,t:c=>c.axe=="mount"},
{n:"Waterproof gaiters (knee high)",d:"Keep snow out of your boots",w:.6,p:40,t:c=>c.snow},
{n:"Trekking poles (adjustable)",d:"Add snow baskets for winter and spring",w:1,p:80,t:c=>c.snow||c.hike.gain>3000},
{n:"Glacier harness (lightweight, adjustable leg loops)",d:"Fits over bulky pants",w:1,p:100,t:c=>c.glacier},
{n:"Climbing helmet",d:"Protects from rockfall and falls",w:.8,p:70,t:c=>c.glacier},
{n:"Crevasse rescue kit",d:"Prusik cords, 2–3 locking carabiners, snow picket or ice screw",w:1.5,p:120,t:c=>c.glacier},
{n:"Glacier rope (split with team)",d:"30–60 m dynamic rope; your share of the weight",w:3.5,p:250,t:c=>c.glacier},
{n:"Emergency bivy",d:"Lightweight shelter for unplanned nights out",w:.4,p:30,t:c=>c.alpine},
{n:"Tent",d:"",w:3.5,p:250,t:c=>c.d>1&&c.s!="winter"},
{n:"4-season tent",d:"Strong poles and snow stakes for wind and snow load",w:5,p:500,t:c=>c.d>1&&c.s=="winter"},
{n:"Sleeping bag (about 30°F)",d:"Down or synthetic",w:2,p:220,t:c=>c.d>1&&c.s=="summer"},
{n:"Sleeping bag (about 20°F)",d:"Down or synthetic",w:2.3,p:280,t:c=>c.d>1&&c.s=="fall"},
{n:"Sleeping bag (about 15°F)",d:"Down or synthetic",w:2.6,p:320,t:c=>c.d>1&&c.s=="spring"},
{n:"Sleeping bag (0°F)",d:"Use a hooded down or synthetic bag",w:3.2,p:380,t:c=>c.d>1&&c.s=="winter"},
{n:"Sleeping pad (R 2–4)",d:"Inflatable or closed-cell foam",w:1,p:80,t:c=>c.d>1&&c.s!="winter"},
{n:"Insulated sleeping pad (R 5+)",d:"Needed for sleeping on snow or frozen ground",w:1.5,p:130,t:c=>c.d>1&&c.s=="winter"},
{n:"Canister stove and fuel",d:"One small canister covers a short trip",w:1,p:70,t:c=>c.d>1&&c.s!="winter"},
{n:"Winter stove and extra fuel",d:"Needs extra fuel to melt snow for water",w:1.5,p:110,t:c=>c.d>1&&c.s=="winter"},
{n:"Water filter (squeeze or pump)",d:"Keep it warm so it doesn't freeze and crack",w:.5,p:40,t:c=>c.d>1}];

const F={
apple:{n:"Apples",k:95,o:6.5,pr:.7},
bar:{n:"Granola or protein bars",k:190,o:1.5,pr:1.2},
mix:{n:"Trail mix (oz)",k:150,o:1,pr:.9},
wrap:{n:"Peanut butter & honey tortilla wraps",k:330,o:3,pr:1.2},
cheese:{n:"Cheese sticks",k:80,o:1,pr:.6},
pretz:{n:"Pretzels or salted crackers (1.5 oz bag)",k:160,o:1.5,pr:1.2},
dried:{n:"Dried mango or dried apple (1 oz)",k:100,o:1,pr:1.5},
choc:{n:"Dark chocolate bars (1.5 oz)",k:230,o:1.5,pr:2.5},
gel:{n:"Energy gels or chews",k:100,o:1.2,pr:2.2},
oat:{n:"Instant oatmeal packets (add nuts)",k:200,o:1.8,pr:.6},
meal:{n:"Freeze-dried dinner pouches",k:550,o:4.5,pr:11},
ramen:{n:"Ramen with a tuna pouch",k:480,o:5.5,pr:3.5},
cocoa:{n:"Hot cocoa or instant soup packets (for a thermos)",k:120,o:1,pr:1},
salami:{n:"Summer sausage or salami (2 oz)",k:200,o:2,pr:3},
elec:{n:"Electrolyte tablets",k:10,o:.1,pr:.5}};

const $=id=>document.getElementById(id);
const removed=new Set(),custom=[];
const foodOff=new Set(),foodQty={},customFood=[];let waterL=null;
const SAFE=/crampon|ice axe|harness|helmet|crevasse|rope|headlamp|first-aid|map, compass|microspikes|bivy/i;
const esc=t=>String(t).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
$("hike").innerHTML=HIKES.map((h,i)=>`<option value="${i}">${h.n}</option>`).join("");
function snowy(s,a){return s=="winter"?a>2500:s=="spring"?a>4000:s=="fall"?a>6000:false}

function menu(c){
let m;
if(c.hot)m=[["apple",2],["bar",2],["wrap",1],["pretz",1],["elec",2]];
else if(c.s=="winter"||c.snow)m=[["bar",3],["wrap",1],["salami",1],["choc",1],["dried",1],["cheese",1],["cocoa",1]];
else m=[["apple",1],["bar",3],["wrap",1],["cheese",2],["dried",1],["cocoa",1]];
if(c.d>1)m.push(["oat",1],[c.hot?"ramen":"meal",1]);
else if(c.glacier||c.hike.gain>=4000)m.push(["oat",1]);
if(c.hike.mi>=9||c.hike.gain>=4000)m.push(["gel",c.glacier?3:2]);
const target=(c.hot?2400:2700)+c.hike.gain/1000*100;
const kcal=m.reduce((a,x)=>a+F[x[0]].k*x[1],0);
const top=Math.max(0,Math.round((target-kcal)/150));
if(top)m.push(["mix",top]);
return m}

function calc(){
const h=HIKES[$("hike").value],s=$("season").value,d=Math.max(1,Math.min(7,+$("days").value||1));
const c={hike:h,s,d,rain:$("rain").value=="1",glacier:!!h.glacier};
c.snow=snowy(s,h.alt)||!!h.permSnow||(c.glacier&&s!="summer");
c.alpine=c.glacier||!!h.permSnow;
c.hot=s=="summer"&&h.alt<9000&&!c.glacier;
c.crampon=c.glacier?"tech":(c.snow&&h.alt>7000)?"strap":null;
c.spikes=!c.crampon&&(c.snow||s=="winter");
c.axe=c.glacier?"mount":(c.snow&&(h.alt>5500||c.crampon))?"walk":null;
let b=$("boots").value;
if(b=="auto")b=c.glacier?"mount":(c.crampon=="strap"&&s=="winter")?"mount":(c.snow&&s=="winter")?"winter":(s=="summer"&&h.alt<5000)?"trail":"hike";
const boot=BOOTS[b],warns=[];
if(c.crampon=="tech"&&b!="mount")warns.push("Technical crampons need mountaineering boots with welts. Change Footwear to mountaineering boots.");
if(c.crampon=="strap"&&(b=="trail"))warns.push("Strap-on crampons need stiff boots; trail shoes are too flexible.");
if(c.snow&&b=="trail")warns.push("Trail shoes are not enough for snow and ice conditions.");
if(b=="mount"&&c.hot&&!c.alpine)warns.push("Mountaineering boots are overkill and hot for this hike.");
if(c.snow)warns.push("Check the WTA and NWAC reports for current snow and avalanche conditions before you go.");
$("note").textContent=`${h.mi} mi, ${h.gain.toLocaleString()} ft gain, high point ${h.alt.toLocaleString()} ft. ${h.note} `+(c.hot?"Expect hot, sunny conditions.":"Expect cool conditions up high.");
const items=[{...boot,worn:1},...GEAR.filter(g=>g.t(c)),...custom.map((g,i)=>({...g,ci:i}))];
let w=0,wr=0,cost=0;const cut=[];
$("gear").innerHTML=items.map(g=>{const off=removed.has(g.n);
if(off){if(SAFE.test(g.n))cut.push(g.n)}else{cost+=g.p;if(g.worn)wr+=g.w;else w+=g.w}
return`<tr class="${off?"off":""}"><td class=chk><input type=checkbox data-n="${esc(g.n)}"${off?"":" checked"} aria-label="Include ${esc(g.n)}"></td><td>${esc(g.n)}${g.worn?" <span class=muted>(worn)</span>":""}${g.ci!==undefined?` <button class=del type=button data-ci="${g.ci}" aria-label="Delete ${esc(g.n)}">✕</button>`:""}${g.d?`<span class=sub>${esc(g.d)}</span>`:""}</td><td class=n>${g.w.toFixed(1)}</td><td class=n>$${g.p}</td></tr>`}).join("");
if(cut.length)warns.push("You left out safety gear ("+cut.join(", ")+"). That raises your risk, so only skip it if your skills and the conditions justify it.");
const m=menu(c).map(([k,q])=>({key:k,n:F[k].n,q:foodQty[k]??q,o:F[k].o,pr:F[k].pr,kc:F[k].k}));
const all=[...m,...customFood.map((f,i)=>({...f,ci:i,key:"x"+i}))];
let fw=0,fc=0,kc=0;
const rows=all.map(f=>{const off=foodOff.has(f.key),tot=f.q*d;
if(!off){fw+=f.o*tot/16;fc+=f.pr*tot;kc+=f.kc*f.q}
return`<tr class="${off?"off":""}"><td class=chk><input type=checkbox data-fk="${f.key}"${off?"":" checked"} aria-label="Include ${esc(f.n)}"></td><td>${esc(f.n)}${f.ci!==undefined?` <button class=del type=button data-fci="${f.ci}" aria-label="Delete ${esc(f.n)}">✕</button>`:""}</td><td class=n><input class=qty type=number min=0 step=1 value="${f.q}" data-fq="${f.key}" aria-label="Per day: ${esc(f.n)}"></td><td class=n>${tot}</td><td class=n>$${(f.pr*tot).toFixed(2)}</td></tr>`}).join("");
const sug=d>1?2+(c.hot?1:0):2+(c.hot?1:0)+(h.mi>=9?1:0);
const liters=waterL??sug,ww=liters*2.2;
const tips=[c.hot?"Salty foods and electrolytes help in the heat; chocolate and cheese can melt, so eat them early.":"",
c.s=="winter"||c.snow?"Keep snacks in an inside jacket pocket so they don't freeze, and use an insulated bottle sleeve with bottles stored upside down.":"",
c.alpine?"Appetite drops with altitude, so bring foods you will actually eat and snack every hour.":"",
d>1?"Bring a small emergency food reserve in case your trip runs long. In winter you will also need extra stove fuel to melt snow.":""].filter(Boolean);
$("food").innerHTML=`<p>About ${Math.round(kc).toLocaleString()} kcal per day from the foods you have checked.</p><div class=scroll><table><thead><tr><th></th><th>Food</th><th class=n>Per day</th><th class=n>Trip total</th><th class=n>Cost</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td></td><td colspan=3><b>Food cost</b></td><td class=n><b>$${fc.toFixed(2)}</b></td></tr></tfoot></table></div><p><b>Water:</b> carry <input class=qty id=wl type=number min=0 step=.5 value="${liters}" aria-label="Liters of water"> L (${ww.toFixed(1)} lb)${waterL!==null&&waterL!==sug?` <span class=muted>(suggested: ${sug} L)</span>`:""}${d>1?", then refill with your filter":""}.</p>${tips.map(t=>`<p class=muted>${t}</p>`).join("")}`;
const total=w+fw+ww;
$("stats").innerHTML=[[w.toFixed(1)+" lb","Gear (pack)"],[fw.toFixed(1)+" lb","Food"],[ww.toFixed(1)+" lb","Water"],[total.toFixed(1)+" lb","Total pack weight"],[wr.toFixed(1)+" lb","Worn (not in pack)"],["$"+Math.round(cost).toLocaleString(),"Gear cost"],["$"+fc.toFixed(2),"Food cost"],["$"+Math.round(cost+fc).toLocaleString(),"Total cost"]].map(x=>`<div class=stat><b>${x[0]}</b><span>${x[1]}</span></div>`).join("");
if(total>35)warns.unshift("Heavy pack: consider trimming extras or splitting loads with a partner.");
$("warn").innerHTML=warns.join("<br>");
}
["hike","season","rain","days","boots"].forEach(i=>$(i).addEventListener("input",calc));
$("hike").addEventListener("change",()=>{$("days").value=HIKES[$("hike").value].days;calc()});
$("gear").addEventListener("change",e=>{const n=e.target.dataset.n;if(n===undefined)return;e.target.checked?removed.delete(n):removed.add(n);calc()});
$("gear").addEventListener("click",e=>{const i=e.target.dataset.ci;if(i===undefined)return;const g=custom.splice(+i,1)[0];if(g)removed.delete(g.n);calc()});
$("add").addEventListener("click",()=>{const n=$("cn").value.trim();if(!n)return;custom.push({n,d:"Added by you",w:Math.max(0,parseFloat($("cw").value)||0),p:Math.max(0,parseFloat($("cp").value)||0)});$("cn").value=$("cw").value=$("cp").value="";calc()});
$("reset").addEventListener("click",()=>{removed.clear();custom.length=0;calc()});
$("food").addEventListener("change",e=>{const t=e.target,d=t.dataset;
if(d.fk!==undefined){t.checked?foodOff.delete(d.fk):foodOff.add(d.fk)}
else if(d.fq!==undefined){const v=Math.max(0,Math.round(+t.value)||0);if(/^x\d+$/.test(d.fq))customFood[+d.fq.slice(1)].q=v;else foodQty[d.fq]=v}
else if(t.id=="wl"){waterL=t.value===""?null:Math.max(0,+t.value)}
else return;calc()});
$("food").addEventListener("click",e=>{const i=e.target.dataset.fci;if(i===undefined)return;customFood.splice(+i,1);[...foodOff].forEach(k=>/^x\d+$/.test(k)&&foodOff.delete(k));calc()});
$("addfood").addEventListener("click",()=>{const n=$("fn").value.trim();if(!n)return;const g=id=>Math.max(0,parseFloat($(id).value)||0);customFood.push({n,q:Math.round(g("fq"))||1,pr:g("fp"),o:g("fo"),kc:g("fk")});["fn","fq","fp","fo","fk"].forEach(id=>$(id).value="");calc()});
$("resetfood").addEventListener("click",()=>{foodOff.clear();customFood.length=0;for(const k in foodQty)delete foodQty[k];waterL=null;calc()});
const KEY="summitPlans";
function getPlans(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function putPlans(p){try{localStorage.setItem(KEY,JSON.stringify(p));return true}catch(e){return false}}
function say(t){$("pmsg").textContent=t}
function listPlans(sel){const p=getPlans(),names=Object.keys(p).sort((a,b)=>p[b].saved-p[a].saved);
$("plans").innerHTML=names.length?names.map(n=>`<option>${esc(n)}</option>`).join(""):"<option value=''>No saved plans yet</option>";
if(sel&&names.includes(sel))$("plans").value=sel}
$("saveplan").addEventListener("click",()=>{
const p=getPlans(),h=HIKES[$("hike").value];
const name=$("pn").value.trim()||`${h.n} (${$("season").value})`;
if(p[name]&&!confirm(`Replace the saved plan "${name}"?`))return;
p[name]={hike:$("hike").value,season:$("season").value,rain:$("rain").value,days:$("days").value,boots:$("boots").value,removed:[...removed],custom:custom.slice(),foodOff:[...foodOff],foodQty:{...foodQty},customFood:customFood.slice(),waterL,saved:Date.now()};
if(putPlans(p)){$("pn").value="";listPlans(name);say(`Saved "${name}".`)}else say("Couldn't save. Your browser may be blocking storage.")});
$("loadplan").addEventListener("click",()=>{
const name=$("plans").value,q=getPlans()[name];
if(!q||!HIKES[q.hike]){say("Pick a saved plan to load.");return}
$("hike").value=q.hike;$("season").value=q.season;$("rain").value=q.rain;$("days").value=q.days;$("boots").value=q.boots;
removed.clear();(q.removed||[]).forEach(x=>removed.add(x));
custom.length=0;custom.push(...(q.custom||[]));
foodOff.clear();(q.foodOff||[]).forEach(x=>foodOff.add(x));
for(const k in foodQty)delete foodQty[k];Object.assign(foodQty,q.foodQty||{});
customFood.length=0;customFood.push(...(q.customFood||[]));
waterL=q.waterL??null;calc();say(`Loaded "${name}".`)});
$("delplan").addEventListener("click",()=>{
const name=$("plans").value,p=getPlans();
if(!p[name]||!confirm(`Delete the saved plan "${name}"?`))return;
delete p[name];putPlans(p);listPlans();say(`Deleted "${name}".`)});
listPlans();
calc();
