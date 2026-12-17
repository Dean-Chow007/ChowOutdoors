// Fee types: per = vehicle | person | pn (person per night) | pd (person per day) | trip.
// ov:1 = only charged on overnight trips (days > 1). s = seasons the fee applies.
const NWFP={n:"Northwest Forest Pass (day pass)",c:5,per:"vehicle",note:"Annual pass is $30. The America the Beautiful pass also works."};
const DISC={n:"Discover Pass (day pass)",c:10,per:"vehicle",note:"Annual pass is $45. Online purchases add a small processing fee."};
const MORA={n:"Mount Rainier entrance fee",c:30,per:"vehicle",note:"Valid for 7 days. Covered by the $80 America the Beautiful pass or the $55 park annual pass."};
const OLYM={n:"Olympic National Park entrance fee",c:30,per:"vehicle",note:"Valid for 7 days. Covered by the $80 America the Beautiful pass or the $55 park annual pass."};
const OLYM_W=[{n:"Olympic wilderness camping permit",c:8,per:"pn",ov:1,note:"$8 per person per night; ages 15 and under are free."},{n:"Permit reservation fee (Recreation.gov)",c:6,per:"trip",ov:1}];
const NOCA_W=[{n:"North Cascades backcountry camping permit",c:10,per:"person",ov:1,note:"$10 per person for the trip (not per night); ages 15 and under are free."},{n:"Permit reservation fee",c:6,per:"trip",ov:1}];
const ENCH=[{n:"Enchantments permit application fee",c:6,per:"trip",ov:1,s:["summer","fall"],note:"Non-refundable, even if the lottery doesn't pick you."},{n:"Enchantments overnight permit",c:5,per:"pd",ov:1,s:["summer","fall"],note:"$5 per person per day, May 15 to Oct 31. Awarded by lottery."}];
const MORA_W=[{n:"Mount Rainier wilderness permit",c:12,per:"pn",ov:1,note:"$12 per person per night; ages 15 and under are free."},{n:"Permit reservation fee (Recreation.gov)",c:6,per:"trip",ov:1}];
const FREE_WILD={n:"Self-issued wilderness permit (free)",c:0,per:"trip",note:"Fill it out at the trailhead."};

// Where to buy each permit or pass: [link, label]. Matched by the fee name.
const LINKS={
"Northwest Forest Pass (day pass)":["https://www.fs.usda.gov/r06/passes/digital-northwest-forest-pass","Buy online"],
"Discover Pass (day pass)":["https://discoverpass.wa.gov","Buy online"],
"Mount Rainier entrance fee":["https://www.nps.gov/mora/planyourvisit/permitsandreservations.htm","Park info"],
"Mount Rainier wilderness permit":["https://www.nps.gov/mora/planyourvisit/wilderness-camping-and-hiking.htm","Reserve"],
"Permit reservation fee (Recreation.gov)":["https://www.nps.gov/mora/planyourvisit/wilderness-camping-and-hiking.htm","Reserve"],
"Mount Rainier climbing fee":["https://www.nps.gov/mora/planyourvisit/climbing.htm","Climbing permits"],
"Olympic National Park entrance fee":["https://www.nps.gov/olym/planyourvisit/fees.htm","Park info"],
"Olympic wilderness camping permit":["https://www.recreation.gov/permits/4098362","Reserve"],
"North Cascades backcountry camping permit":["https://www.recreation.gov/permits/4675322","Reserve"],
"Permit reservation fee":["https://www.recreation.gov/permits/4675322","Reserve"],
"Enchantments permit application fee":["https://www.recreation.gov/permits/233273","Apply"],
"Enchantments overnight permit":["https://www.recreation.gov/permits/233273","Apply"],
"Mt. Adams Climbing Pass":["https://www.recreation.gov/activitypass/mt-adams-climb","Buy online"],
"Mount St. Helens climbing permit":["https://www.recreation.gov/permits/4675309","Buy online"],
"Mt. Hood Climbing Permit (3-day)":["https://www.recreation.gov/activitypass/AP21894","Buy online"],
"Central Cascades Wilderness day-use permit (booking fee)":["https://www.recreation.gov/ticket/facility/300009","Reserve"],
"Central Cascades Wilderness overnight permit (booking fee)":["https://www.fs.usda.gov/r06/willamette/permits/central-cascades-wilderness-permits","Reserve"],
"Mt. Shasta Summit Pass":["https://www.fs.usda.gov/r05/shasta-trinity/permits","Buy online"]};

const HIKES=[
{area:"Mount Rainier National Park",n:"Skyline Trail Loop (Paradise)",mi:5.5,gain:1700,alt:6800,days:1,note:"Snow lingers into July; winter road access to Paradise may require tire chains.",fees:[MORA]},
{area:"Mount Rainier National Park",n:"Grove of the Patriarchs",mi:1.3,gain:50,alt:2000,days:1,note:"Short, flat boardwalk loop. Check road and trail status first.",fees:[MORA]},
{area:"Mount Rainier National Park",n:"Tolmie Peak Lookout (Mowich Lake)",mi:5.6,gain:1100,alt:5900,days:1,note:"Mowich Lake Road is gravel and often closes late in the season.",fees:[MORA]},
{area:"Mount Rainier National Park",n:"Spray Park (Mowich Lake)",mi:7,gain:1700,alt:6400,days:1,note:"Wildflower meadows in summer; snow can last into July.",fees:[MORA]},
{area:"Mount Rainier National Park",n:"Burroughs Mountain (Sunrise)",mi:7,gain:2500,alt:7800,days:1,note:"Exposed alpine tundra with little shade. Distances vary by which Burroughs you reach.",fees:[MORA]},
{area:"Mount Rainier National Park",n:"Camp Muir",mi:9,gain:4600,alt:10080,days:1,permSnow:1,note:"The route is the Muir Snowfield, which has snow year-round. Day hikers who stop at Camp Muir generally don't need a climbing permit; confirm with the park. Roped glacier travel begins beyond the camp. Overnight stays need a wilderness permit.",fees:[MORA,...MORA_W]},
{area:"Mount Rainier National Park",n:"Mount Rainier Summit (Disappointment Cleaver)",mi:16,gain:9000,alt:14411,days:2,glacier:1,note:"Technical glacier climb with crevasse and rockfall hazards. Go with an experienced team or a guide. A climbing permit is picked up in person at the park.",fees:[MORA,{n:"Mount Rainier climbing fee",c:82,per:"person",note:"2026 fee, per person per climb. Pay online at Pay.gov before you arrive."},{n:"Mount Rainier wilderness permit",c:12,per:"pn",note:"$12 per person per night; required even for a single-push climb. Ages 15 and under are free."},{n:"Permit reservation fee (Recreation.gov)",c:6,per:"trip"}]},
{area:"Olympic National Park",n:"Hall of Mosses and Spruce Nature Trail (Hoh)",mi:1.5,gain:100,alt:800,days:1,note:"Easy, family-friendly rainforest loops.",fees:[OLYM]},
{area:"Olympic National Park",n:"Marymere Falls (Lake Crescent)",mi:1.8,gain:500,alt:900,days:1,note:"Short forest walk to a waterfall; slippery when wet.",fees:[OLYM]},
{area:"Olympic National Park",n:"Sol Duc Falls",mi:1.6,gain:200,alt:2000,days:1,note:"Easy walk to a waterfall; the trail can be muddy.",fees:[OLYM]},
{area:"Olympic National Park",n:"Hurricane Hill",mi:3.2,gain:700,alt:5757,days:1,note:"Mountain views and wildflowers; the road can close for snow.",fees:[OLYM]},
{area:"Olympic National Park",n:"Mount Storm King",mi:4.2,gain:2100,alt:4090,days:1,note:"Steep, with a rope-assisted section near the top and big drop-offs.",fees:[OLYM]},
{area:"Olympic National Park",n:"Ozette Triangle (coast loop)",mi:9.4,gain:400,alt:100,days:1,note:"Boardwalk and beach loop; check tide tables. Overnight camping needs a wilderness permit.",fees:[OLYM,...OLYM_W]},
{area:"Olympic National Park",n:"Enchanted Valley (Quinault)",mi:26,gain:1500,alt:1800,days:3,note:"Long river-valley trek to a historic chalet. Check bridge and trail conditions.",fees:[OLYM,...OLYM_W]},
{area:"Olympic National Park",n:"High Divide and Seven Lakes Basin Loop",mi:18.5,gain:3900,alt:5050,days:3,note:"Popular loop with lakes and ridge views; permits are limited.",fees:[OLYM,...OLYM_W]},
{area:"North Cascades",n:"Cascade Pass",mi:7.4,gain:1800,alt:5400,days:1,note:"Steady switchbacks to a pass with glacier views; the road is closed in winter.",fees:NOCA_W},
{area:"North Cascades",n:"Maple Pass Loop (Rainy Pass)",mi:7.2,gain:2000,alt:6600,days:1,note:"Popular loop with alpine views, especially good in fall color.",fees:[{...NWFP,note:"The Mountaineers lists a Northwest Forest Pass or interagency pass for Maple Pass parking. Annual pass is $30."}]},
{area:"North Cascades",n:"Sourdough Mountain Lookout",mi:10.5,gain:5100,alt:5985,days:1,note:"Very steep with little water; hot in summer.",fees:NOCA_W},
{area:"Mount Baker Area",n:"Heliotrope Ridge (Coleman Glacier view)",mi:5.5,gain:1400,alt:5600,days:1,note:"Stream crossings and a close-up view of the Coleman Glacier.",fees:[NWFP]},
{area:"Mount Baker Area",n:"Easton Glacier, Mt. Baker",mi:14,gain:7500,alt:10778,days:2,glacier:1,note:"Roped glacier travel with crevasse hazards. Go with experienced partners or a guide. Baker has no climbing fee.",fees:[NWFP,FREE_WILD]},
{area:"Highway 2 and Mountain Loop",n:"Mount Pilchuck",mi:5.4,gain:2300,alt:5300,days:1,note:"The final scramble to the lookout is rocky and can be icy early and late in the season.",fees:[NWFP]},
{area:"Highway 2 and Mountain Loop",n:"Lake Twenty-Two",mi:5.4,gain:1350,alt:2400,days:1,note:"Old-growth forest to a lake under a cliff face; avalanche paths in winter.",fees:[NWFP]},
{area:"Highway 2 and Mountain Loop",n:"Lake Serene (Bridal Veil Falls)",mi:7.2,gain:2000,alt:2500,days:1,note:"Steep stairs near the end; winter avalanche risk above the lake.",fees:[NWFP]},
{area:"Highway 2 and Mountain Loop",n:"Wallace Falls",mi:5.6,gain:1300,alt:1600,days:1,note:"State park with several waterfall viewpoints.",fees:[DISC]},
{area:"Snoqualmie and I-90",n:"Rattlesnake Ledge",mi:4,gain:1160,alt:1700,days:1,note:"Popular and crowded; start early on weekends. Parking rules at the lake can change, so confirm before you go.",fees:[]},
{area:"Snoqualmie and I-90",n:"Mount Si",mi:8,gain:3150,alt:3900,days:1,note:"Steep and rocky; the upper trail can ice over in cold snaps.",fees:[DISC]},
{area:"Snoqualmie and I-90",n:"Mailbox Peak",mi:9.4,gain:4000,alt:4822,days:1,note:"Very steep; snow and ice make it much harder in winter.",fees:[DISC]},
{area:"Snoqualmie and I-90",n:"Snow Lake (Alpental)",mi:7.2,gain:1800,alt:4400,days:1,note:"Rocky trail to a large lake; avalanche terrain in winter.",fees:[NWFP]},
{area:"Enchantments and Leavenworth",n:"Colchuck Lake",mi:8.5,gain:2200,alt:5600,days:1,note:"Day use needs a free self-issued permit. Overnight stays are by lottery.",fees:[NWFP,{n:"Day-use permit (free, self-issued)",c:0,per:"trip",note:"Fill it out at the trailhead."},...ENCH]},
{area:"Enchantments and Leavenworth",n:"Enchantments Core Zone (Aasgard Pass)",mi:19,gain:4500,alt:7800,days:2,note:"Overnight permits are by lottery; check Recreation.gov. Aasgard Pass is a steep climb or descent.",fees:[NWFP,...ENCH]},
{area:"Mount Adams",n:"Mount Adams South Climb",mi:12,gain:6700,alt:12276,days:2,permSnow:1,note:"Long non-technical climb on snow; many climbers camp at Lunch Counter. A helmet, ice axe and crampons are advised.",fees:[{n:"Mt. Adams Climbing Pass",c:15,per:"person",s:["summer"],note:"Required above 7,000 ft from May 1 to Sept 30. This price comes from older Forest Service pages, so confirm the current price on Recreation.gov."},NWFP]},
{area:"Mount St. Helens",n:"Mount St. Helens Summit",mi:10,gain:4500,alt:8330,days:1,note:"Climbing permits are required year-round above 4,800 ft, with a quota April 1 to Oct 31.",fees:[{n:"Mount St. Helens climbing permit",c:20,per:"person",s:["spring","summer","fall"],note:"Quota season fee on Recreation.gov. Some sources still list $15."},{n:"Permit reservation fee (Recreation.gov)",c:6,per:"trip",s:["spring","summer","fall"]}]},
{area:"Highway 2 and Mountain Loop",n:"Mount Dickerman",mi:8.2,gain:3950,alt:5760,days:1,note:"Steady climb to a summit with big views and a sheer drop on its north side. Spring runoff makes a muddy stretch, and the Mountain Loop Highway closes short of the trailhead in late fall, which turns it into a snowshoe trip.",fees:[NWFP]},
{area:"Highway 2 and Mountain Loop",n:"Mount Pugh",mi:11,gain:5300,alt:7201,days:1,note:"Steep and exposed above Stujack Pass, with a razorback ridge and a permanent snowfield. The upper scramble is non-technical but can be treacherous in snow or bad weather; Stujack Pass is a good turnaround if heights bother you. Check recent trip reports for snow on the ridge and add traction or an ice axe from the gear list if needed.",fees:[]},
{area:"Highway 2 and Mountain Loop",n:"Gunn Peak",mi:7.5,gain:4900,alt:6240,days:1,helmet:1,note:"A Class 3-4 climbing route, not a maintained trail, rated hard and meant for experienced climbers. WTA notes numerous search and rescue missions here. The Mountaineers lists it at 8.0 mi and 4,000 ft gain from the end of Forest Road 6024 (2,300 ft), reached from Baring, and rates it Strenuous 5, Technical 4. The area is environmentally sensitive: pack out all waste and stay on durable surfaces.",fees:[{...NWFP,note:"The Mountaineers says a Northwest Forest Pass is required; WTA lists no pass. Confirm before you go."}]},
{area:"Highway 2 and Mountain Loop",n:"Sloan Peak (Corkscrew Route)",mi:12,gain:5900,alt:7835,days:2,glacier:1,note:"Glacier climb with a Class 3 summit scramble, usually done July through September, and you may need to camp on snow through June. Bedal Creek trailhead is 3 miles up Forest Road 4096 (high-clearance 4WD recommended). Distance and gain vary by approach (Bedal Creek is about 5,100 ft, Cougar Creek about 5,900 ft). WTA's 9-mile, 2,900 ft figures cover only the hike to the base.",fees:[{...NWFP,note:"WTA lists no pass for this trailhead, but The Mountaineers says a Northwest Forest Pass is required. Confirm before you go."}]},
{area:"Highway 2 and Mountain Loop",n:"Vesper Peak",mi:8,gain:4000,alt:6214,days:1,note:"A scramble with route-finding, some falls of 10-20 feet, exposed edges, and a steep snowfield that often lingers just below the summit. There are no bridges at the water crossings. The Mountain Loop Highway closes for the winter.",fees:[{...NWFP,note:"WTA lists the America the Beautiful Pass or a Northwest Forest Pass."}]},
{area:"North Cascades",n:"Eldorado Peak",mi:10,gain:6716,alt:8876,days:2,glacier:1,note:"Long climb to a knife-edge summit. WTA says it isn't technically difficult but needs climbing experience and equipment, and The Mountaineers lists it as the Inspiration Glacier route, so glacier gear is included. The trailhead is on Cascade River Road at Mile Marker 20, reached by about 10 miles of gravel that often washes out.",fees:[NWFP,...NOCA_W]},
{area:"North Cascades",n:"Black Peak",mi:12,gain:5100,alt:8970,days:1,note:"WTA rates this hike Hard, and The Mountaineers lists the South Ridge as an alpine scramble. It starts near Rainy Pass. Check recent trip reports for snow and route conditions.",fees:[{...NWFP,note:"WTA lists no pass for this hike, but the Rainy Pass area trailheads (such as Maple Pass) list a Northwest Forest Pass or interagency pass. Confirm before you go."}]},
{area:"Lake Chelan and Holden",n:"Bonanza Peak (Mary Green Glacier)",mi:14,gain:6300,alt:9511,days:2,glacier:1,note:"The Mountaineers lists this as an Intermediate Mountaineering Climb with standard glacier gear, June to August. You reach Holden Village by the Lady of the Lake boat to Lucerne and a bus. WTA calls the route a Class 4 scramble and marked the trail closed until further notice because of the Martin Fire (noted Aug 29, 2025), so check current status before you plan. Boat and bus fares are not included here.",fees:[NWFP]},
{area:"Enchantments and Leavenworth",n:"Dragontail Peak (Aasgard Pass)",mi:16,gain:5300,alt:8840,days:1,note:"A strenuous scramble (Technical 5) up Aasgard Pass, which is snow-covered early in the season (watch for avalanche danger) and talus later. The Mountaineers lists May to August and standard alpine equipment including crampons. Day trips need a parking pass and the free self-issued permit; overnight trips need an Enchantments permit.",fees:[NWFP,{n:"Day-use permit (free, self-issued)",c:0,per:"trip",dayonly:1,note:"Fill it out at the trailhead."},...ENCH]},
{area:"Enchantments and Leavenworth",n:"Colchuck Peak (East Route)",mi:13,gain:5100,alt:8705,days:1,permSnow:1,note:"A basic alpine climb or scramble (Strenuous 4, Technical 4) past Colchuck Lake. The route climbs snow early in the season or talus to the Colchuck Glacier, which has no crevasses but can be icy by mid-season, so crampons are planned in. The Mountaineers lists May to August.",fees:[NWFP,{n:"Day-use permit (free, self-issued)",c:0,per:"trip",dayonly:1,note:"Fill it out at the trailhead."},...ENCH]},
{area:"Enchantments and Leavenworth",n:"Mount Stuart (Cascadian Couloir)",mi:11.1,gain:8000,alt:9415,days:2,permSnow:1,note:"The Mountaineers lists this route as Technical 5, Strenuous 5, usually with a base camp near Ingalls Creek, from a road-end trailhead (4,243 ft) up the Teanaway River Road, which may be snowed in into June. Expect steep snow early in the season and rockfall after snowmelt; standard alpine equipment and crampons are recommended. Distance is from WTA; gain is from The Mountaineers (WTA lists 6,309 ft). Their page doesn't mention Enchantments permits for this route, but camping in an Enchantments permit zone would need one.",fees:[NWFP]},
{area:"Oregon Cascades",n:"Mount Hood (South Side)",mi:8,gain:5235,alt:11235,days:1,glacier:1,note:"A Grade II basic glacier climb (Strenuous 1, Technical 2) from Timberline Lodge, listed by The Mountaineers for May to June. Watch for the bergschrund and crevasses near the top, the sulfur fumaroles at Devil's Kitchen, and rockfall (check with the ranger station after July). An early start avoids soft snow and rockfall near the summit. Oregon Sno-Park permits are required in the Timberline lots from Nov 1 to Apr 30.",fees:[{n:"Mt. Hood Climbing Permit (3-day)",c:20,per:"person",note:"Required above 9,500 ft. An annual permit is $50. Buy on Recreation.gov before you climb."}]},
{area:"Oregon Cascades",n:"South Sister (Climbers Trail)",mi:13,gain:4900,alt:10358,days:1,note:"A strenuous climbers trail (Technical 3) from Devils Lake, listed for June to October. The route skirts the Lewis Glacier near 8,800 ft. Day-use wilderness permits are required at this trailhead from June 15 to October 15 and are booked on Recreation.gov.",fees:[NWFP,{n:"Central Cascades Wilderness day-use permit (booking fee)",c:1,per:"trip",dayonly:1,s:["summer","fall"],note:"Recreation.gov listing shows a $1 processing fee for day use and no per-person price. Permits are required June 15 to Oct 15."},{n:"Central Cascades Wilderness overnight permit (booking fee)",c:6,per:"trip",ov:1,s:["summer","fall"],note:"The Forest Service lists a $6 processing fee for overnight permits."}]},
{area:"Northern California",n:"Mount Shasta (Avalanche Gulch)",mi:12,gain:7200,alt:14162,days:1,permSnow:1,helmet:1,boots:"mount",note:"A Grade II, Class 3 snow climb. The Mountaineers lists a helmet, ice axe and crampons as required, May to August. The Forest Service describes about 6 miles each way and 8-12 hours round trip, with crevasses more visible in late summer and fall and rockfall on the south slopes after midsummer. Check the Mount Shasta Avalanche Center, and raise # of days if you plan to camp.",fees:[{n:"Mt. Shasta Summit Pass",c:25,per:"person",note:"Required above 10,000 ft and valid for 3 days. An annual pass is $30. People under 16 don't need one."},{n:"Wilderness permit (free)",c:0,per:"trip",note:"Required year-round; issued at ranger stations and trailheads."}]},
{area:"North Cascades",n:"Forbidden Peak (West Ridge)",mi:8,gain:5600,alt:8815,days:2,glacier:1,note:"The Mountaineers lists the West Ridge as a Grade II intermediate alpine climb (four pitches, 5.6) from the Boston Basin trailhead (3,200 ft), with a glacier crossing and a snow- and ice-filled couloir; snow often covers the rock until early July and the season runs May to August. The descent uses several single-rope rappels. The planner doesn't include rock protection (cams, nuts, slings), so add yours with 'Add your own gear'. Boston Basin camping permits are frequently difficult to obtain. Round-trip distance is the figure you gave me; gain is from The Mountaineers.",fees:[{...NWFP,note:"The Mountaineers lists a Northwest Forest Pass for the Boston Basin trailhead."},...NOCA_W]},
{area:"Oregon Cascades",n:"Middle Sister",mi:16.2,gain:5049,alt:10056,days:2,glacier:1,note:"Climbed year-round, mostly in summer. The glacier approaches are described as easy glacier slogs, but the last stretch to the summit is loose rock. Routes start from Pole Creek on the east side or Obsidian on the west; the Obsidian area has a limited-entry permit of 20 people a day. Distance and gain are the figures you gave me, and your route may differ.",fees:[{...NWFP,note:"SummitPost lists a trail pass for parking: $5 single use or $30 annual. A Northwest Forest Pass works at many Forest Service sites; confirm for your trailhead."},{n:"Wilderness permit (free)",c:0,per:"trip",s:["summer","fall"],note:"Free wilderness permits are required from Memorial Day to Oct 15."},{n:"Central Cascades Wilderness overnight permit (booking fee)",c:6,per:"trip",ov:1,s:["summer","fall"],note:"The Forest Service lists a $6 processing fee for overnight permits (June 15 to Oct 15)."}]},
{area:"Oregon Cascades",n:"North Sister",mi:15.2,gain:5039,alt:10085,days:2,helmet:1,note:"The most technical of the Three Sisters, with loose volcanic rock, rockfall and class 4 sections; helmets are a good idea year-round. Under snow, the Bowling Alley can be hard snow or ice. Highway 242 is closed in winter. Distance and gain are the figures you gave me, and your route may differ.",fees:[{...NWFP,note:"Listed for trailhead parking. Confirm for your trailhead."},{n:"Wilderness permit (free)",c:0,per:"trip",s:["summer","fall"],note:"Free wilderness permits are required from Memorial Day to Oct 15. The Obsidian approach needs a free limited-entry permit from the McKenzie Ranger District, available within 30 days of the trip."},{n:"Central Cascades Wilderness overnight permit (booking fee)",c:6,per:"trip",ov:1,s:["summer","fall"],note:"The Forest Service lists a $6 processing fee for overnight permits (June 15 to Oct 15)."}]}
];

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
{n:"Climbing helmet",d:"Protects from rockfall and falls",w:.8,p:70,t:c=>c.glacier||c.hike.helmet},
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
const permitOff=new Set();
const SAFE=/crampon|ice axe|harness|helmet|crevasse|rope|headlamp|first-aid|map, compass|microspikes|bivy/i;
const esc=t=>String(t).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
$("hike").innerHTML=[...new Set(HIKES.map(h=>h.area))].map(a=>`<optgroup label="${a}">${HIKES.map((h,i)=>h.area==a?`<option value="${i}">${h.n}</option>`:"").join("")}</optgroup>`).join("");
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
const h=HIKES[$("hike").value],s=$("season").value,d=Math.max(1,Math.min(14,+$("days").value||1)),P=Math.max(1,Math.min(12,Math.round(+$("ppl").value)||1));
const c={hike:h,s,d,rain:$("rain").value=="1",glacier:!!h.glacier};
c.snow=snowy(s,h.alt)||!!h.permSnow||(c.glacier&&s!="summer");
c.alpine=c.glacier||!!h.permSnow;
c.hot=s=="summer"&&h.alt<9000&&!c.glacier;
c.crampon=c.glacier?"tech":(c.snow&&h.alt>7000)?"strap":null;
c.spikes=!c.crampon&&(c.snow||s=="winter");
c.axe=c.glacier?"mount":(c.snow&&(h.alt>5500||c.crampon))?"walk":null;
let b=$("boots").value;
if(b=="auto")b=h.boots?h.boots:c.glacier?"mount":(c.crampon=="strap"&&s=="winter")?"mount":(c.snow&&s=="winter")?"winter":(s=="summer"&&h.alt<5000)?"trail":"hike";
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
const nights=d>1?d-1:1,cars=Math.ceil(P/4);
let pt=0;
const prow=(h.fees||[]).filter(f=>(!f.ov||d>1)&&(!f.dayonly||d==1)&&(!f.s||f.s.includes(s))).map(f=>{
const m=f.per=="vehicle"?cars:f.per=="person"?P:f.per=="pn"?P*nights:f.per=="pd"?P*d:1;
const amt=f.c*m,off=permitOff.has(f.n);if(!off)pt+=amt;
const how=f.per=="vehicle"?` &times; ${m} vehicle${m>1?"s":""}`:f.per=="person"?` &times; ${m} people`:f.per=="pn"?` &times; ${P} people &times; ${nights} night${nights>1?"s":""}`:f.per=="pd"?` &times; ${P} people &times; ${d} days`:"";
return`<tr class="${off?"off":""}"><td class=chk><input type=checkbox data-pn="${esc(f.n)}"${off?"":" checked"} aria-label="Include ${esc(f.n)}"></td><td>${esc(f.n)}<span class=sub>$${f.c}${how}${f.note?". "+esc(f.note):""}</span>${LINKS[f.n]?`<a class=buy href="${LINKS[f.n][0]}" target=_blank rel="noopener noreferrer">${LINKS[f.n][1]} &rarr;</a>`:""}</td><td class=n>$${amt.toFixed(2)}</td></tr>`}).join("");
$("permits").innerHTML=prow?`<div class=scroll><table><thead><tr><th></th><th>Permit or fee</th><th class=n>Cost</th></tr></thead><tbody>${prow}</tbody><tfoot><tr><td></td><td><b>Permits &amp; fees</b></td><td class=n><b>$${pt.toFixed(2)}</b></td></tr></tfoot></table></div>`:"<p>No permit or pass fees are listed for this hike and season. Confirm current rules before you go.</p>";
const total=w+fw+ww;
$("stats").innerHTML=[[w.toFixed(1)+" lb","Gear (pack)"],[fw.toFixed(1)+" lb","Food"],[ww.toFixed(1)+" lb","Water"],[total.toFixed(1)+" lb","Total pack weight"],[wr.toFixed(1)+" lb","Worn (not in pack)"],["$"+Math.round(cost).toLocaleString(),"Gear cost"],["$"+fc.toFixed(2),"Food cost"],["$"+pt.toFixed(2),"Permits & fees"],["$"+Math.round(cost+fc+pt).toLocaleString(),"Total cost"]].map(x=>`<div class=stat><b>${x[0]}</b><span>${x[1]}</span></div>`).join("");
if(total>35)warns.unshift("Heavy pack: consider trimming extras or splitting loads with a partner.");
$("warn").innerHTML=warns.join("<br>");
}
["hike","season","rain","days","boots","ppl"].forEach(i=>$(i).addEventListener("input",calc));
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
p[name]={hike:$("hike").value,season:$("season").value,rain:$("rain").value,days:$("days").value,boots:$("boots").value,ppl:$("ppl").value,permitOff:[...permitOff],removed:[...removed],custom:custom.slice(),foodOff:[...foodOff],foodQty:{...foodQty},customFood:customFood.slice(),waterL,saved:Date.now()};
if(putPlans(p)){$("pn").value="";listPlans(name);say(`Saved "${name}".`)}else say("Couldn't save. Your browser may be blocking storage.")});
$("loadplan").addEventListener("click",()=>{
const name=$("plans").value,q=getPlans()[name];
if(!q||!HIKES[q.hike]){say("Pick a saved plan to load.");return}
$("hike").value=q.hike;$("season").value=q.season;$("rain").value=q.rain;$("days").value=q.days;$("boots").value=q.boots;$("ppl").value=q.ppl||1;permitOff.clear();(q.permitOff||[]).forEach(x=>permitOff.add(x));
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
$("permits").addEventListener("change",e=>{const n=e.target.dataset.pn;if(n===undefined)return;e.target.checked?permitOff.delete(n):permitOff.add(n);calc()});
$("resetpermits").addEventListener("click",()=>{permitOff.clear();calc()});
listPlans();
calc();

/* ---------- Hike map ---------- */
// Approximate trailhead locations [latitude, longitude]. Pins at shared trailheads are nudged apart so they can be clicked; edit here to fine-tune.
const COORDS={
"Skyline Trail Loop (Paradise)":[46.7861,-121.7350],
"Camp Muir":[46.7840,-121.7368],
"Mount Rainier Summit (Disappointment Cleaver)":[46.7878,-121.7385],
"Grove of the Patriarchs":[46.7351,-121.5604],
"Tolmie Peak Lookout (Mowich Lake)":[46.9342,-121.8645],
"Spray Park (Mowich Lake)":[46.9325,-121.8608],
"Burroughs Mountain (Sunrise)":[46.9153,-121.6437],
"Hall of Mosses and Spruce Nature Trail (Hoh)":[47.8604,-123.9342],
"Marymere Falls (Lake Crescent)":[48.0590,-123.7972],
"Mount Storm King":[48.0606,-123.8003],
"Sol Duc Falls":[47.9692,-123.8618],
"High Divide and Seven Lakes Basin Loop":[47.9668,-123.8668],
"Hurricane Hill":[47.9733,-123.5176],
"Ozette Triangle (coast loop)":[48.1530,-124.6670],
"Enchanted Valley (Quinault)":[47.5560,-123.5980],
"Cascade Pass":[48.4785,-121.0830],
"Maple Pass Loop (Rainy Pass)":[48.5169,-120.7355],
"Sourdough Mountain Lookout":[48.7150,-121.1450],
"Heliotrope Ridge (Coleman Glacier view)":[48.8800,-121.8700],
"Easton Glacier, Mt. Baker":[48.7190,-121.7470],
"Mount Pilchuck":[48.0880,-121.8140],
"Lake Twenty-Two":[48.0820,-121.7660],
"Lake Serene (Bridal Veil Falls)":[47.8160,-121.5590],
"Wallace Falls":[47.8660,-121.6790],
"Rattlesnake Ledge":[47.4350,-121.7690],
"Mount Si":[47.4875,-121.7228],
"Mailbox Peak":[47.4770,-121.6710],
"Snow Lake (Alpental)":[47.4430,-121.4195],
"Colchuck Lake":[47.5300,-120.8125],
"Enchantments Core Zone (Aasgard Pass)":[47.5285,-120.8085],
"Mount Adams South Climb":[46.1300,-121.5200],
"Mount St. Helens Summit":[46.1400,-122.1500],
"Mount Dickerman":[48.0538,-121.4900],
"Mount Pugh":[48.1454,-121.4161],
"Gunn Peak":[47.7800,-121.4650],
"Sloan Peak (Corkscrew Route)":[48.0863,-121.3084],
"Vesper Peak":[48.0250,-121.4779],
"Eldorado Peak":[48.5136,-121.1964],
"Black Peak":[48.5195,-120.7320],
"Bonanza Peak (Mary Green Glacier)":[48.2020,-120.8050],
"Dragontail Peak (Aasgard Pass)":[47.5315,-120.8140],
"Colchuck Peak (East Route)":[47.5272,-120.8105],
"Mount Stuart (Cascadian Couloir)":[47.4350,-120.8600],
"Mount Hood (South Side)":[45.3311,-121.7113],
"South Sister (Climbers Trail)":[44.0190,-121.7660],
"Mount Shasta (Avalanche Gulch)":[41.3517,-122.2331],
"Forbidden Peak (West Ridge)":[48.4940,-121.1320],
"Middle Sister":[44.1130,-121.6110],
"North Sister":[44.1148,-121.6092]};
const OUT_OF_STATE=new Set(["Oregon Cascades","Northern California"]);
let map=null;const pins=[];
function syncMap(){
if(!map)return;
const sel=+$("hike").value,h=HIKES[sel];
pins.forEach((m,i)=>{if(!m)return;const on=i==sel;m.setStyle({radius:on?12:8,fillColor:on?"#e08a1e":"#2f6b4f"});if(on)m.bringToFront()});
$("mapsel").textContent=h?`Selected: ${h.n} (${h.area}), ${h.mi} mi, ${h.gain.toLocaleString()} ft gain`:"Click a pin to choose a hike."}
function initMap(){
if(!window.L||!$("map"))return;
map=L.map("map",{scrollWheelZoom:false,dragging:!L.Browser.mobile,tap:false});
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:17,attribution:"&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"}).addTo(map);
const pts=[],allPts=[];
HIKES.forEach((h,i)=>{const ll=COORDS[h.n];if(!ll){console.warn("No map location for",h.n);return}
const m=L.circleMarker(ll,{radius:8,weight:2,color:"#ffffff",fillColor:"#2f6b4f",fillOpacity:.95});
m.bindTooltip(`${esc(h.n)}<br>${h.mi} mi · ${h.gain.toLocaleString()} ft gain`);
m.on("click",()=>{$("hike").value=String(i);$("hike").dispatchEvent(new Event("change"))});
m.addTo(map);pins[i]=m;allPts.push(ll);if(!OUT_OF_STATE.has(h.area))pts.push(ll)});
map.fitBounds(pts,{padding:[24,24]});
$("mapwa").addEventListener("click",()=>map.fitBounds(pts,{padding:[24,24]}));
$("mapall").addEventListener("click",()=>map.fitBounds(allPts,{padding:[24,24]}));
const calcOnly=calc;calc=function(){calcOnly();syncMap()};
syncMap()}
initMap();
