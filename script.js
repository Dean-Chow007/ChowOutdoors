const HIKES=[
{n:"Rattlesnake Ledge",mi:4,gain:1160,alt:1700,days:1},
{n:"Mount Si",mi:8,gain:3150,alt:3900,days:1},
{n:"Mount Pilchuck",mi:5.4,gain:2300,alt:5300,days:1},
{n:"Skyline Trail, Mt. Rainier",mi:5.5,gain:1700,alt:6800,days:1},
{n:"Mount St. Helens Summit",mi:10,gain:4500,alt:8330,days:1},
{n:"Enchantments Core Zone",mi:19,gain:4500,alt:7800,days:2},
{n:"Camp Muir, Mt. Rainier",mi:9,gain:4600,alt:10080,days:1,glacier:1},
{n:"Easton Glacier, Mt. Baker",mi:14,gain:6700,alt:10781,days:2,glacier:1}];
const GEAR=[
{n:"Daypack (30 L)",w:1.8,p:90,t:c=>c.d==1},
{n:"Backpacking pack (50 L)",w:3.5,p:200,t:c=>c.d>1},
{n:"Hiking boots / trail shoes",w:2.5,p:150,worn:1,t:c=>1},
{n:"Headlamp",w:.2,p:30,t:c=>1},
{n:"First-aid kit",w:.5,p:25,t:c=>1},
{n:"Map & compass",w:.3,p:20,t:c=>1},
{n:"Sunglasses & sunscreen",w:.4,p:30,t:c=>1},
{n:"Shorts",w:.4,p:40,worn:1,t:c=>c.hot},
{n:"Moisture-wicking T-shirt",w:.3,p:30,worn:1,t:c=>c.hot},
{n:"Sun hat",w:.2,p:25,t:c=>c.hot},
{n:"Hiking pants",w:.9,p:80,worn:1,t:c=>!c.hot},
{n:"Long-sleeve base layer",w:.5,p:60,t:c=>!c.hot},
{n:"Insulated jacket",w:1,p:180,t:c=>!c.hot},
{n:"Beanie & gloves",w:.4,p:40,t:c=>!c.hot},
{n:"Rain jacket",w:.9,p:140,t:c=>c.rain||c.s!="summer"},
{n:"Microspikes",w:.9,p:70,t:c=>c.snow&&!c.glacier},
{n:"Gaiters",w:.6,p:40,t:c=>c.snow},
{n:"Trekking poles",w:1,p:80,t:c=>c.snow||c.hike.gain>3000},
{n:"Ice axe",w:1.2,p:90,t:c=>c.glacier||(c.snow&&c.hike.alt>6000)},
{n:"Crampons",w:2,p:200,t:c=>c.glacier},
{n:"Climbing helmet",w:.8,p:70,t:c=>c.glacier},
{n:"Harness & glacier kit",w:1.5,p:120,t:c=>c.glacier},
{n:"Tent",w:3.5,p:250,t:c=>c.d>1},
{n:"Sleeping bag",w:2,p:220,t:c=>c.d>1&&c.s=="summer"},
{n:"Winter sleeping bag (0°F)",w:3,p:380,t:c=>c.d>1&&c.s!="summer"},
{n:"Sleeping pad",w:1,p:80,t:c=>c.d>1},
{n:"Stove & fuel",w:1,p:70,t:c=>c.d>1},
{n:"Water filter",w:.5,p:40,t:c=>c.d>1}];
const $=id=>document.getElementById(id);
$("hike").innerHTML=HIKES.map((h,i)=>`<option value="${i}">${h.n}</option>`).join("");
function snowy(s,a){return s=="winter"?a>2500:s=="spring"?a>4000:s=="fall"?a>6000:false}
function calc(){
const h=HIKES[$("hike").value],s=$("season").value,d=Math.max(1,Math.min(7,+$("days").value||1));
const c={hike:h,s,d,rain:$("rain").value=="1",glacier:!!h.glacier,snow:snowy(s,h.alt)||!!h.glacier&&s!="summer"};
c.hot=s=="summer"&&h.alt<9000;
$("info").textContent=`${h.mi} mi, ${h.gain.toLocaleString()} ft gain, high point ${h.alt.toLocaleString()} ft. `+(c.glacier?"Glacier travel: go with a roped team and training. ":"")+(c.snow?"Expect snow and ice. ":"")+(c.hot?"Expect hot, sunny conditions.":"Expect cool conditions up high.");
const items=GEAR.filter(g=>g.t(c));
let w=0,cost=0;
$("gear").innerHTML=items.map(g=>{cost+=g.p;if(!g.worn)w+=g.w;return`<tr><td>${g.n}${g.worn?" <span class=muted>(worn)</span>":""}</td><td class=n>${g.w.toFixed(1)}</td><td class=n>$${g.p}</td></tr>`}).join("");
const kcal=(c.hot?2600:c.s=="summer"?2800:3200)*d,fw=kcal/1000*.55,fc=(d>1?12:8)*d;
const liters=c.hot?3:2,ww=liters*2.2;
const total=w+fw+ww;
$("food").innerHTML=`<p><b>Food:</b> about ${kcal.toLocaleString()} kcal (${fw.toFixed(1)} lb, roughly $${fc}). ${d>1?"Think oatmeal, freeze-dried dinners, tortillas, nut butter, bars.":"Think sandwiches, trail mix, bars, and a salty snack."}</p><p><b>Water:</b> carry ${liters} L (${ww.toFixed(1)} lb) at the start${d>1?", then refill with your filter":""}.</p>`;
$("stats").innerHTML=[[w.toFixed(1)+" lb","Gear (pack)"],[fw.toFixed(1)+" lb","Food"],[ww.toFixed(1)+" lb","Water"],[total.toFixed(1)+" lb","Total pack weight"],["$"+(cost+fc).toLocaleString(),"Gear + food cost"]].map(x=>`<div class=stat><b>${x[0]}</b><span>${x[1]}</span></div>`).join("");
$("warn").textContent=(total>35?"Heavy pack: consider trimming extras or splitting loads with a partner. ":"")+(c.snow?"Check the WTA and NWAC reports for current snow and avalanche conditions before you go.":"");
}
["hike","season","rain","days"].forEach(i=>$(i).addEventListener("input",calc));
$("hike").addEventListener("change",()=>{$("days").value=HIKES[$("hike").value].days;calc()});
calc();
