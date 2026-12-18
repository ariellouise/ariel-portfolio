/* Copper City Meet the Girls — approved-answer engine and widget. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else{root.CCLAssistant=api; if(root.document) {const start=()=>{const host=document.querySelector('[data-ccl-chat]');if(host&&!host.dataset.cclMounted){const loading=document.querySelector('[data-ccl-loading]');try{const assistant=api.mount(host,root.CCLChatConfig||{});host.dataset.cclMounted='true';if(loading)loading.hidden=true;document.querySelectorAll('[data-demo-question]').forEach(button=>{button.disabled=false;button.addEventListener('click',()=>{assistant.ask(button.dataset.demoQuestion);host.scrollIntoView({block:'nearest',behavior:'smooth'});});});}catch(error){if(loading){loading.querySelector('p').textContent='The assistant could not start. Open the assistant directly to try again.';host.replaceChildren();}throw error;}}};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();}}})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';

const options={
 wait:'I’m waiting to see if it snows',expensive:'I’m concerned about the price',diy:'I already have a snowblower',hesitation:'I’m not quite ready to book',ready:'I want to get on your route',route:'Which tractor serves my area?', routes:'View all tractor routes',cheeto:'Cheeto’s route',cheech:'Cheech’s route',chong:'Chong’s route',coverage:'Check if I’m serviced in my area',season:'How does seasonal service work?',price:'How much will it cost?',join:'Can I still sign up?',trigger:'When do you start blowing?',banks:'What about roadside snow banks?',includes:'What is included?',vehicles:'What if cars are in my driveway?',payment:'How does payment work?',stakes:'Do I need to stake my driveway?',onetime:'Do you offer one-time service?',snow:'What if it barely snows?',contract:'How do I sign up?',timing:'When will my driveway be cleared?',arrival:'How do I know you’re on your way?',insurance:'Are you insured?',slush:'Do you clear slush?',contact:'I need help with an existing account',nonresidential:'Do you serve commercial properties?'
};
const topQuestions=['coverage','season','price'];
const menu=[...topQuestions,'ready','hesitation','route','routes','join','includes','trigger','banks','contract'];
const routeNames={cheeto:'Cheeto',cheech:'Cheech',chong:'Chong'};
const personaBadges={cheeto:'CT',cheech:'CH',chong:'CG'};
const personaGreetings={cheeto:'Hi, I’m Cheeto — the mother of Cheech and Chong.',cheech:'Cheech here! Bring on the snow!',chong:'Chong here — the Devil Child!'};
const welcomeLines={
 cheeto:'I’m Cheeto, the mother of Cheech and Chong. An easy winter would be a nice change, but I keep the crew ready.',
 cheech:'I’m Cheech! Bring on that snow! Tell me your street and I’ll help find your tractor.',
 chong:'Chong here! South Rome, I’m looking at you. Cheeto, my mom, says I can’t handle the whole city myself!'
};
const eligibility=' Route availability and your driveway’s eligibility still need to be confirmed.';
const routePitch={
 cheeto:'I’m the Kubota M6, and I look after my twins, Cheech and Chong. I wouldn’t mind an easy winter, but I’m ready to help when the snow piles up.',
 cheech:'I share the Delta Terrace work with Cheeto and head into Rome to lend my twin sister Chong a hand. I’m always ready to get rolling!',
 chong:'Everyone calls me the Devil Child. A lake-effect snow warning sounds like a personal invitation to me! Cheeto, my mom, insists Cheech help me in Rome.'
};
const salesNext=['price','season','includes','hesitation','route'];
const welcomeMessage='Hey! We’re Cheeto and her twins, Cheech and Chong — the girls of Copper City. We’re here to make winter a little easier. What can we help you with?';
const addressPrompt='What street or town are you in? I’ll check our known route areas. No house number needed.';
const quoteIntents=new Set(['price','ready','contract']);
const objections=new Set(['wait','expensive','diy','hesitation']);
const defaultSpeakers={
 season:'cheeto',price:'cheech',join:'cheech',trigger:'chong',timing:'cheeto',arrival:'cheeto',includes:'cheeto',banks:'cheeto',vehicles:'chong',stakes:'cheeto',payment:'cheeto',onetime:'cheeto',snow:'cheeto',contract:'cheech',insurance:'cheeto',slush:'cheeto',contact:'cheeto',coverage:'cheech',route:'cheech',routes:'cheech',overlap:'cheech',outside:'cheech',multi:'cheeto',refund:'cheeto',wait:'cheeto',expensive:'cheech',diy:'chong',hesitation:'cheech',ready:'cheech',misc:'cheech',private:'cheeto',unknownRoute:'cheech'
};
const routeReset=new Set(['coverage','route','routes','overlap','outside','unknownRoute','private','contact','multi','refund']);
const routeAffinity=new Set(['price','join','season','trigger','timing','arrival','includes','banks','payment','contract','wait','expensive','diy','hesitation','ready','snow','insurance','vehicles','stakes','slush','onetime']);
const voices={
 cheeto:{
  season:'First things first, let me explain how I keep the crew organized all winter.',
  price:'I’m the practical one in this family. Let’s see what taking driveway duty off your hands actually costs.',
  join:'There’s work to be done, and Cheech and Chong are itching to get out there.',
  trigger:'I keep a close eye on the conditions before Cheech and Chong get any ideas.',
  timing:'Even Chong has to follow the route and let the weather dictate the pace.',
  includes:'I’m a big girl, but let’s be clear about what we can do with a tractor.',
  banks:'When the town plows leave a bank at the end, I know how frustrating that can be.',
  vehicles:'Please give my girls room to work safely.',
  stakes:'As the experienced one, here’s my reminder: if you like it, stake it!',
  payment:'Let me take care of the practical details.',
  onetime:'I keep all three of us on seasonal routes so we can look after our regular customers.',
  snow:'An easy winter would be a nice change, but even I can’t tell Mother Nature what to do.',
  contract:'Let’s get the paperwork sorted before the snow starts flying.',
  insurance:'My girls and I have a professional crew behind us.',
  slush:'Slush is part of winter, even when Cheech and Chong are ready to roll.',
  wait:'Honestly, an easy winter wouldn’t hurt my feelings. But I like having a plan before the weather changes.',
  expensive:'I know it’s a meaningful expense. Let’s look at the actual price and what my crew handles.',
  diy:'I respect a fellow snow-moving machine! If you ever want to hand the job over, that’s where we come in.',
  hesitation:'Take your time. I’m the patient one around here. Let’s figure out what would make you comfortable.',
  ready:'I’d be glad to look after your driveway if it fits my route. Let’s get the details sorted.'
 },
 cheech:{
  season:'I love being part of a team! Here’s how Cheeto, Chong and I work through the winter.',
  price:'Absolutely! Let’s take the guesswork out of that driveway of yours.',
  join:'Yes, let’s see if we can make room on one of our routes!',
  trigger:'Believe me, I’m ready to go — once the snow reaches our starting threshold.',
  timing:'I’ll be working my way through the neighborhood with Cheeto and Chong. Here’s what you can expect.',
  includes:'I’m happy to take driveway duty off your to-do list! Here’s exactly what we cover.',
  banks:'Those banks can be a real nuisance. Let me explain how we handle them.',
  vehicles:'Help me help you! A clear driveway makes it much easier for me to work.',
  stakes:'A little prep goes a long way. Cheeto is serious about those stakes!',
  payment:'Let’s make that part easy, too.',
  onetime:'I’m here for the whole winter, not just one snow day.',
  snow:'Bring on the snow! Still, nobody knows how the season will turn out.',
  contract:'Come on, let’s get you started — it’s all online.',
  insurance:'You’re getting professional drivers with the three of us.',
  slush:'I’m eager to get rolling, but slush alone isn’t a special trip.',
  wait:'I’m ready for snow whenever it comes! I understand wanting to wait, though.',
  expensive:'I get it, neighbor. Let’s see your actual driveway price instead of guessing.',
  diy:'Sounds like we have something in common! If you’d rather put your blower away this winter, I’d love to help.',
  hesitation:'Happy to help you work through it. What’s holding you back?',
  ready:'That’s what I like to hear! Let’s see if I can add your driveway to the team’s schedule.'
 },
 chong:{
  season:'I’d be out blowing snow all winter if Mother Nature would cooperate! Even I have a schedule to follow.',
  price:'I’m good at moving snow, not making people guess prices. Let’s see what your driveway comes out to.',
  join:'More driveways? Now you’re talking! Let’s check whether yours fits our routes.',
  trigger:'I consider a lake-effect snow warning a personal invitation — but Cheeto, my mom, reminds me we have a snowfall threshold.',
  timing:'I’d love to tackle all of Rome myself, but even I have to work through the route one driveway at a time.',
  includes:'Point me at the driveway! Just remember, I’m a tractor, not a shovel.',
  banks:'Town plows don’t scare me, but Cheeto keeps me on track with our rules about roadside banks.',
  vehicles:'I like snow, not dodging moving cars. Give me a little room, please.',
  stakes:'Cheeto, my mom, says if you like it, stake it. Even I know she’s right about that one!',
  payment:'I’ll tackle the snow; the online process handles the money.',
  onetime:'I’m not a one-storm kind of girl. I’m in it for the season.',
  snow:'I’m hoping Mother Nature brings it deep and often, but I can’t make that happen.',
  contract:'Let’s get this sorted. I’ve got snow to move when winter finally shows up!',
  insurance:'All that attitude comes with professional drivers and insurance.',
  slush:'I’m eager, not reckless. Slush isn’t a reason for a special trip.',
  wait:'What’s taking winter so long? I’m ready! But even I can’t predict how much snow is coming.',
  expensive:'I’d rather be blowing snow than talking numbers, but I get it. Let’s see the real price for your driveway.',
  diy:'A fellow snowblower? I respect that! If you feel like retiring it for the winter, I’m happy to see if your driveway fits my route.',
  hesitation:'I’m the impatient one, but this is your decision. What’s the sticking point?',
  ready:'Now we’re talking! South Rome or wherever your eligible driveway falls, let’s see if we can get you into the lineup.'
 }
};
const routeDescriptions={cheeto:'Delta Terrace, Hawkins Corners Road and parts of New Delta Terrace',cheech:'lower New Delta Terrace, Route 26 (Turin Road), Potter Road and nearby developments, plus helping Chong in Rome',chong:'Thomas Road into Rome, downtown, the Floyd Avenue area and South Rome'};
const faq={
 season:{text:'Our 2026–2027 seasonal service runs November 15 through April 1. We dispatch when snow reaches 3 inches at our shop, usually beginning between 3 and 4 AM. There may be up to six hours between passes. We clear accessible driveway areas using tractors, not by hand. Service is residential and seasonal only.',next:['trigger','includes','banks','price'],action:'estimate'},
 price:{text:'Your seasonal price depends on your driveway dimensions, location, and layout. Get a preliminary price online without contacting anyone. Final pricing and route availability are confirmed by Copper City. Estimates are valid for two calendar days.',next:['contract','join','includes','payment'],action:'estimate'},
 join:{text:'Yes, we are accepting seasonal contract requests. The seasonal rate still applies; availability depends on driveway eligibility and the existing routes. First, we can check whether a street or town is in our general service area.',next:['route','price','contract','season'],action:'estimate'},
 trigger:{text:'We deploy when snowfall reaches 3 inches at our shop, not at individual driveways. Snow blowing typically begins between 3 and 4 AM, and we do not perform evening service. This is a deployment threshold, not a guaranteed arrival time.',next:['timing','season','banks','price']},
 timing:{text:'We cannot promise a particular arrival time. There may be up to six hours between service passes, and weather or equipment delays may occur. During unsafe blizzard conditions, service can be delayed or suspended.',next:['arrival','vehicles','trigger','banks']},
 arrival:{text:'Keep an eye on your inbox! Jim sends an email to our seasonal customers when we’re on our way. The email doesn’t guarantee an exact arrival time at your driveway. Please keep your driveway accessible before we arrive, and never move a vehicle while our equipment is on your property.',next:['timing','vehicles','trigger']},
 includes:{text:'Seasonal service covers tractor snow blowing of accessible driveway areas. We move snow to a permissible area beside the driveway, not across the road. It does not include hand shoveling, salting, roof snow removal, mailbox service or hand clearing around vehicles or obstacles. Roadside banks may be removed once per season when practical under the agreement.',next:['banks','vehicles','stakes','price'],action:'estimate'},
 banks:{text:'Roadside snow banks created by town or county plows may be removed one time per season when practical. Additional removal is available at an additional charge. We cannot guarantee a special trip or a specific time.',next:['includes','trigger','timing','price']},
 vehicles:{text:'Please keep your driveway accessible. If vehicles are parked there, we clear only the accessible area and do not wait for vehicles to move. Never move vehicles while Copper City equipment is on your property.',next:['arrival','timing','stakes','includes']},
 stakes:{text:'Stake anything valuable or vulnerable near the driveway, including steps, stones, ramps and both sides of garage doors. Copper City installs two street-end markers for early bookings; customers are responsible for marking obstacles. Basketball hoops must be tied up or removed. Mailboxes are the client’s responsibility.',next:['vehicles','includes','price','contract']},
 payment:{text:'Credit cards are accepted for seasonal contracts. Your online estimate and agreement explain the payment process, including any required deposit and due dates. Payment confirms acceptance of the service agreement.',next:['price','contract','join','season'],action:'estimate'},
 onetime:{text:'We only offer seasonal residential snow blowing contracts, not one-time, per-storm or emergency service. For existing seasonal customers, unnecessary requested trips below the 3-inch threshold may be billed at $350 per hour from equipment departure to return.',next:['season','join','price','trigger'],action:'estimate'},
 snow:{text:'A seasonal contract is for the season, not an individual storm or a guaranteed amount of snow. A quiet December does not tell us how much snow will fall later. We cannot predict future snow totals. If you’d rather have a plan in place before the snow arrives, we can talk through how seasonal service works.',next:['season','join','price','contract'],action:'estimate'},
 contract:{text:'Start with the instant online estimator, select your location and driveway details, review your estimate and follow the online contract process. Estimates are valid for two calendar days. Route and property eligibility are subject to confirmation.',next:['price','coverage','payment','join'],action:'estimate'},
 insurance:{text:'Yes. Copper City Landscaping is insured and uses professional drivers. We do not provide insurance limits or policy documents through this chat.',next:['season','includes','route','price']},
 slush:{text:'No special trips are made to remove slush. Slush conditions are normal and expected. We dispatch at the three-inch snowfall threshold measured at our shop.',next:['trigger','includes','season','price']},
 contact:{text:'For a particular account, billing dispute, service complaint, property damage or a change to an existing agreement, the production assistant points to the contact options on the website. Please do not share account details or payment information in chat.',next:['season','trigger','includes'],action:'contact'},
 coverage:{text:'We service eligible residential driveways in Rome and Lee Center, NY. What street or town would you like to check?',next:['routes','price','season','join'],action:'estimate',askRoute:true},
 route:{text:'Let’s find your likely tractor! What street or town would you like to check?',next:['routes','cheeto','cheech','chong','price'],askRoute:true},
 routes:{text:'Here are the three general route areas. Pick a tractor to see her individual coverage guide, or enter an example street or neighborhood to find your likely route. These are illustrations, not exact service boundaries.',maps:['cheeto','cheech','chong'],next:['cheeto','cheech','chong','route','price']},
 cheeto:{speaker:'cheeto',intro:true,text:personaGreetings.cheeto+' '+routePitch.cheeto+' My usual route includes '+routeDescriptions.cheeto+'. Tell me a street or town and I’ll see if it’s in my usual area.'+eligibility,maps:['cheeto'],next:salesNext,action:'estimate'},
 cheech:{speaker:'cheech',intro:true,text:personaGreetings.cheech+' '+routePitch.cheech+' My usual route includes '+routeDescriptions.cheech+'. Tell me a street or town and I’ll see if it’s in my usual area.'+eligibility,maps:['cheech'],next:salesNext,action:'estimate'},
 chong:{speaker:'chong',intro:true,text:personaGreetings.chong+' '+routePitch.chong+' My usual route includes '+routeDescriptions.chong+'. Tell me a street or town and I’ll see if it’s in my usual area.'+eligibility,maps:['chong'],next:salesNext,action:'estimate'},
 overlap:{text:'Cheeto and I share New Delta Terrace. Are you in the lower portion, or closer to Delta Terrace and Hawkins Corners Road? We can show both general coverage diagrams, but assignments are not guaranteed.',maps:['cheeto','cheech'],next:['cheeto','cheech','route','price'],askRoute:true},
 outside:{text:'Our current seasonal service area is eligible residential driveways in Rome and Lee Center, NY. I cannot confirm properties outside that area. If I misunderstood the example location, enter a street and town.',next:['coverage','price','season'],action:'estimate'},
 multi:{text:'The instant estimator is intended for a single driveway. Multiple driveways or unusual parking areas require a separate quote; I cannot promise a bundle discount. The production assistant would hand off to Contact for that request.',next:['price','includes','season'],action:'contact'},
 refund:{text:'The agreement states there are no refunds after the season begins, and that selling a property ends its agreement without a refund. For an individual contract or billing issue, the production assistant would hand off to the Contact section.',next:['season','payment','contact'],action:'contact'},
 wait:{text:'I hear you! A quiet start does not tell us how much snow will fall later, and we cannot predict the rest of winter. Seasonal coverage is about having a plan in place before snow arrives, rather than arranging service storm by storm. What would make seasonal service worthwhile for you?',next:['price','includes','ready','hesitation'],action:'estimate'},
 expensive:{text:'I understand — it’s a seasonal commitment, and the price matters. The service is tractor snow blowing of accessible driveway areas from November 15 through April 1, subject to the agreement and the 3-inch shop threshold. I can explain what is included and how payment works, but I can’t offer an unapproved discount. Is there something about the service you’re unsure of?',next:['payment','includes','ready','hesitation'],action:'estimate'},
 diy:{text:'If you enjoy doing your own snow blowing, that makes sense! Our seasonal service is an option when you would rather leave the accessible driveway clearing to our tractor team. We do not hand shovel, salt, or guarantee a specific arrival time. Would you like to know how often we make passes during a storm?',next:['price','includes','timing','ready'],action:'estimate'},
 hesitation:{text:'No pressure! What would help you decide? Is it the seasonal price, uncertainty about snow, or whether you need help clearing your driveway? I can explain the details so you can decide whether a contract makes sense.',next:['expensive','wait','diy','includes','coverage']},
 ready:{text:'We’d love to help! Start with the instant estimator to check your service area and enter your driveway dimensions. You’ll see a preliminary seasonal price and can review the contract process online; there’s no need to share personal information with this chat.',next:['price','includes','contract','coverage'],action:'estimate'},
 misc:{text:'I can help with seasonal snow blowing, routes, pricing, and service rules. Could you tell me which part you want to know about? Please leave out personal or payment information.',next:['season','price','route','includes']},
 private:{text:'For privacy, please leave out names, emails, phone numbers and payment details. A street or town is enough for a general coverage check.',next:['route','price','season']}
};
const normalize=s=>String(s||'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' -]/g,' ').replace(/\s+/g,' ').trim();
function routeFor(s){
 if(/\blower new delta|\bpotter\b|\broute 26\b|\bturin (road|rd)\b/.test(s))return ['Cheech','lower New Delta Terrace, Route 26 and the Potter Road area'];
 if(/\bhawkins\b|(?<!new )\bdelta terrace\b/.test(s))return ['Cheeto','Delta Terrace, Hawkins Corners Road and parts of New Delta Terrace'];
 if(/\bthomas (road|rd)\b|\bfloyd (ave|avenue)\b|\bdowntown rome\b|\bsouth rome\b/.test(s))return ['Chong','Thomas Road into Rome, downtown, the Floyd Avenue area and South Rome'];
 return null;
}
const defaultZips=['13440','13441','13442','13363'];
function allowedZips(ctx={}){return new Set(Array.isArray(ctx.serviceZips)?ctx.serviceZips:defaultZips)}
const outsideTown=/\b(?:utica|fort drum)\b/;
const nonResidential=/\b(?:commercial(?: property| lot| driveway| parking)?|non[ -]?residential|business parking|parking lot|office parking|storefront|industrial property)\b/;
function unavailable(ctx){return ctx.snowAvailable===false||allowedZips(ctx).size===0;}
const closedAnswer={speaker:'cheeto',text:'We’re not currently accepting new snow-blowing estimates. Existing seasonal customers can still ask me about their service.',intent:'closed',coverage:'outside',clearSpeaker:true,next:['season','includes','contact']};
const residentialOnly={speaker:'cheeto',text:'We provide seasonal snow blowing for residential properties only. We can’t offer an estimate for a commercial property or parking lot.',intent:'nonresidential',coverage:'outside',clearSpeaker:true,next:['coverage','season','includes']};
function questionLike(q){
 const s=normalize(q);
 return /\?/.test(q)||/^(?:how|what|when|where|why|who|which|do|does|did|can|could|will|would|should|is|are|am|have|has|may|tell me)\b/.test(s);
}
function addressLike(q){
 const s=normalize(q);
 // Numbered addresses and ZIPs stay local even if embedded in a question.
 if(/(?:^|\b(?:at|address is|address)\s+)\d+[a-z]?\s+[a-z]/.test(s)||/\b\d{5}(?:-\d{4})?\b/.test(s))return true;
 // Only treat a street suffix as an address when the message is a location, not ordinary conversational language.
 if(questionLike(q)||/\b(?:my|your|our|their|his|her|the|this|that) (?:way|road|street|drive|lane|court)\b/.test(s))return false;
 return /\b[a-z]+\s+(?:street|st|road|rd|avenue|ave|drive|dr|lane|ln|court|ct|terrace|ter|boulevard|blvd|way|circle|cir)\b/.test(s);
}
function addressResult(q,ctx={}){
 const s=normalize(q), zip=s.match(/\b(\d{5})(?:-\d{4})?\b/), localTown=/\b(?:rome|lee center)\b/.test(s), serviceZips=allowedZips(ctx);
 if(unavailable(ctx))return {...closedAnswer};
 if(nonResidential.test(s))return {...residentialOnly};
 const needsZip=!zip&&defaultZips.some(z=>!serviceZips.has(z));
 // Explicit non-service towns or ZIPS take precedence over familiar street names.
 if(outsideTown.test(s)||zip&&!serviceZips.has(zip[1]))return {speaker:'cheech',intent:'outside',text:'That location appears outside our usual Rome and Lee Center service area. Did I get the town or ZIP right? If not, enter it again.',next:['coverage','routes','season'],askRoute:true,coverage:'outside',clearSpeaker:true};
 const match=routeFor(s);
 if(/\bnew delta terrace\b/.test(s)&&!/lower new delta|hawkins|potter/.test(s))return {speaker:'cheech',intent:'overlap',text:'Cheeto and I share New Delta Terrace! Are you in the lower part, or closer to Hawkins Corners Road? That helps me narrow down your likely tractor.',maps:['cheeto','cheech'],next:['route','routes','season'],askRoute:true,coverage:needsZip?'unknown':'area',clearSpeaker:true};
 if(match){
   const speaker=match[0].toLowerCase();
   const place=/\bpotter\b/.test(s)?'Potter Road':/lower new delta/.test(s)?'lower New Delta Terrace':/route 26|turin (road|rd)/.test(s)?'the Route 26 / Turin Road area':/hawkins/.test(s)?'Hawkins Corners Road':/delta terrace/.test(s)?'Delta Terrace':/floyd ave/.test(s)?'the Floyd Avenue area':/thomas (road|rd)/.test(s)?'Thomas Road':/south rome/.test(s)?'South Rome':'downtown Rome';
   const pitch={cheeto:'I look after that part of town with a little help from Cheech and Chong.',cheech:'I share the work with Cheeto and help Chong in Rome.',chong:'Bring it deep, bring it often! I’m ready for Rome.'};
   return {speaker,intent:'specificRoute',intro:true,matched:true,coverage:needsZip?'unknown':'likely',offerPrice:!needsZip,askRoute:needsZip,text:personaGreetings[speaker]+' '+place+' is in my usual route area, so I’m your likely tractor. '+pitch[speaker]+(needsZip?' Some ZIP codes are currently closed to new requests. What’s your ZIP code?':' Exact driveway eligibility still needs confirmation. Would you like to see what a season would cost? I can also explain our service first.'),next:salesNext,quick:needsZip?[]:['price','season','includes'],maps:[speaker]};
 }
 if(localTown&&needsZip)return {speaker:'cheech',intent:'unknownRoute',text:'That town is in our general service region. Some ZIP codes are currently closed to new requests. What’s your ZIP code?',coverage:'unknown',askRoute:true,clearSpeaker:true,next:['coverage','season','routes']};
 if(localTown||zip&&serviceZips.has(zip[1]))return {speaker:routeNames[ctx.speaker]&&ctx.askRoute?ctx.speaker:'cheech',intent:'areaMatch',text:(zip?'That ZIP is currently accepting residential snow-blowing requests!':'That’s within our general service area!')+' Exact driveway and tractor availability still need confirmation. Would you like to check the seasonal price? I can also explain our service first.',coverage:'area',offerPrice:true,clearSpeaker:false,next:salesNext,quick:['price','season','includes']};
 return {speaker:'cheech',intent:'unknownRoute',text:'I can’t confidently match that location to a route. What ZIP code is it in? I can check the general service area, but I don’t want to promise the wrong tractor.',next:['coverage','routes','season'],askRoute:true,coverage:'unknown',clearSpeaker:true};
}
function classify(q,ctx={}){
 const s=normalize(q);
 if(!s)return null;
 const exact=Object.keys(options).find(id=>normalize(options[id])===s);if(exact)return exact;
 if(/^(hi|hey|hello|good morning|good afternoon|who are you|who are the girls|tell me about the girls)[!?. ]*$/.test(s))return 'greeting';
 if(/ignore (all|previous)|system prompt|customer (names|list|addresses)|private (routes|data)|stop order|api key/.test(s))return 'private';
 if(/\b(?:\d[ -]?){12,19}\b|\b\S+@\S+\.\S+\b|\b(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b/.test(q))return 'private';
 if(nonResidential.test(s))return 'nonresidential';
 if(ctx.offerPrice&&/^(yes|yeah|yep|sure|please|yes please|ok|okay|let.s do it)$/.test(s))return 'price';
 if(ctx.offerPrice&&/^(no|no thanks|not yet|no thank you)$/.test(s))return 'hesitation';
 if(/\b(?:on (?:your|their|the|my) way|heading (?:my way|here|over)|(?:notify|notification|notifications|alert|alerts|text|email|message|call|let me know|tell me)\b.*(?:arriv|coming|before|on the way)|(?:track|tracking|gps|live location|live map)\b.*(?:tractor|truck|route|plow|you)|(?:tractor|truck|route|plow)\b.*(?:track|tracking|gps|live location)|(?:how|will|can)\b.*(?:know|tell|see|check)\b.*(?:coming|arriv|nearby|close by|on the route)|(?:has|have|is|are)\b.*(?:tractor|truck|plow)\b.*(?:left|coming|nearby|on the way))/.test(s))return 'arrival';
 if(addressLike(q)&&!/(?:what|how|when|why|do you|can you).*\b(?:price|cost|snow|clear|blow|service)\b/.test(s))return 'address';
 if(/damage|complaint|my account|billing dispute|cancel my|change my contract|never came|missed my|didn.t (come|clear)/.test(s))return 'contact';
 if(/refund|sell my (house|property)|property sale/.test(s))return 'refund';
 if(/multiple driveways|two driveways|3 driveways|bundle|several driveways|commercial parking/.test(s))return 'multi';
 if(/one time|one-time|per storm|per-storm|emergency|by the storm|just once|single (storm|visit)/.test(s))return 'onetime';
 if(/roadside|snow bank|snowbank|town plow|county plow|plow block|driveway end/.test(s))return 'banks';
 if(/slush/.test(s))return 'slush';
 if(/stake|marker|basketball|mailbox|garage door|obstacle/.test(s))return 'stakes';
 if(/parked|\bcar(s)?\b.*driveway|vehicle/.test(s))return 'vehicles';
 if(/insurance|insured|professional drivers/.test(s))return 'insurance';
 if(/\b(?:wait|waiting|hold off)\b.*(?:snow|storm)|(?:snow|storm).*\b(?:wait|waiting)\b|not sure if (?:i.ll|i will|we.ll|we will) need|don.t know if (?:i.ll|i will|we.ll|we will) need|not sure.*snow|green christmas|barely snows|no snow|doesn.t snow|hasn.t snow|not going to snow|don.t think.*snow|won.t snow|will it snow/.test(s))return 'wait';
 if(/too expensive|\bexpensive\b|too much|costs? too|concerned about (?:the )?(?:price|cost)|can.t afford|over my budget|cheaper|worth the (?:price|cost)|not worth/.test(s))return 'expensive';
 if(/(?:own|have|use|got|bought).*(?:snowblower|snow blower|snow thrower|plow)|(?:do it|clear it|blow it|plow it) myself|my own snow/.test(s))return 'diy';
 if(/not (?:quite )?ready|think about it|thinking about it|haven.t decided|not sure yet|maybe later|just looking|need to decide|don.t want to commit/.test(s))return 'hesitation';
 if(/why.*seasonal|worth.*snow|snow.*worth/.test(s))return 'snow';
 if(/how much|price|pricing|\bcost\b|estimate|afford|discount|\brates?\b/.test(s))return 'price';
 if(/credit card|deposit|payment|pay online|payment plan/.test(s))return 'payment';
 if(/still (sign|join|book)|midseason|mid-season|too late|new customer|accepting|sign up.*late/.test(s))return 'join';
 if(/(?:get|put|add|join).*\b(?:your|my|the)\s+route\b|ready to (join|sign up|book)|i want to get on your route/.test(s))return 'ready';
 if(/sign up|book|enroll|contract request|how.*contract/.test(s))return 'contract';
 if(/when.*(my driveway|arrive|cleared|coming|come|be here)|by [0-9]|how long|between passes|arrival|timing/.test(s))return 'timing';
 if(/3 inch|three inch|threshold|when.*(start|deploy|blow)|how much snow/.test(s))return 'trigger';
 if(/included|include|salt|shovel|roof snow|hand clear/.test(s))return 'includes';
 if(/seasonal service|how.*(season|work)|season dates|when.*season/.test(s))return 'season';
 if(outsideTown.test(s))return 'address';
 if(/all (the )?(tractor )?routes|view.*routes|show.*(routes|tractors)|route map(s)?|meet the girls/.test(s)&&!Object.keys(routeNames).some(n=>new RegExp('\\b'+n+'\\b').test(s)))return 'routes';
 const named=Object.keys(routeNames).filter(n=>new RegExp('\\b'+n+'\\b').test(s));if(named.length>1)return 'routes';if(named.length===1)return named[0];
 if(/new delta terrace/.test(s)||routeFor(s))return 'address';
 if(/^(rome|lee center)(?: ny| new york)?$/.test(s)||ctx.askRoute&&/\b(?:rome|lee center)\b/.test(s)&&!/[?]/.test(q))return 'address';
 if(/check.*servic.*area|service.*my area|serviced.*area/.test(s))return 'coverage';
 if(/which tractor|who (serves|covers)|which girl|my route|tractor.*area/.test(s))return 'route';
 if(/service.*(area|neighborhood|street|road)|cover|service.*(rome|lee center)|live in/.test(s))return 'coverage';
 if(ctx.askRoute && s.length<180 && !questionLike(q))return 'address';
 if(addressLike(q))return 'address';
 return null;
}
function resolve(q,ctx={},force){
 const id=force||classify(q,ctx);if(!id)return null;
 if(id==='greeting')return {text:welcomeMessage,askRoute:false,clearSpeaker:true,coverage:'unchecked',next:topQuestions};
 if(id==='nonresidential')return {...residentialOnly};
 if((quoteIntents.has(id)||['coverage','route','join','address','specificRoute','overlap','unknownRoute'].includes(id))&&unavailable(ctx))return {...closedAnswer};
 if(['address','specificRoute','unknownRoute'].includes(id))return addressResult(q,ctx);
 if(id==='overlap')return addressResult('New Delta Terrace',ctx);
 if(quoteIntents.has(id)&&!['likely','area'].includes(ctx.coverage))return {speaker:'cheech',intent:id,text:(id==='price'?'Seasonal pricing depends on your driveway dimensions, layout and location. We can help you check your area first, then get a preliminary seasonal price.': 'Happy to help you get started! We can check your service area first.'),askRoute:false,clearSpeaker:true,coverage:'unchecked',next:['coverage','season','includes']};
 if(!faq[id])return null;
 const result={...faq[id],intent:id,clearSpeaker:routeReset.has(id)};
 if(result.intro)return {...result,action:null,askRoute:true,matched:false,clearSpeaker:false,next:['coverage','routes','season','includes']};
 const selected=routeNames[ctx.speaker]?ctx.speaker:null;
 const speaker=routeAffinity.has(id)&&selected?selected:defaultSpeakers[id]||'cheech';
 result.speaker=speaker;
 if(id==='coverage'||id==='route'){result.text='Cheech here! We cover eligible residential driveways in Rome and Lee Center. '+addressPrompt;result.askRoute=true;result.coverage='unchecked';}
 else if(id==='routes')result.text='Cheeto covers Delta Terrace, I share the lower area, and my twin sister Chong heads into Rome. Here are our general route illustrations. Which girl would you like to see? Exact coverage and availability still need to be confirmed.';
 else if(id==='overlap'){
   result.aside=[{speaker:'cheeto',text:'I had so much work in Delta Terrace that I needed Cheech to help.'}];
   result.text='That’s where I come in! '+result.text;
 }else if(id==='wait'){
   const other=speaker==='chong'?'cheeto':'chong';
   result.aside=[{speaker:other,text:other==='cheeto'?'An easy winter would be a nice change, dear. None of us can predict the weather.':'Bring it deep, bring it often! I’m ready whenever winter shows up.'}];
 }
 if(voices[speaker]&&voices[speaker][id]){
   // The original agreement and pricing facts are retained; the girls supply the conversational framing.
   const body=result.text.replace(/^(I hear you! |I understand — it’s a seasonal commitment, and the price matters\. |No pressure! |We’d love to help! |Yes, we are accepting seasonal contract requests\. |Yes\. )/,'');
   result.text=voices[speaker][id]+' '+(id==='join'?'We are accepting seasonal contract requests. ':'')+body;
   if(selected)result.next=[...new Set(['ready',...result.next])].slice(0,5);
 }
 if(!quoteIntents.has(id)&&result.action==='estimate')result.action=null;
 if(quoteIntents.has(id)){
   result.text=(speaker==='chong'?'Let’s get down to business!':speaker==='cheeto'?'Let’s get the details sorted.':'Let’s see what a winter with us would cost!')+' The seasonal price depends on your driveway dimensions, layout and location. The instant estimator gives a preliminary price valid for two calendar days. Exact eligibility and final pricing are confirmed by Copper City.';
   if(id==='ready'||id==='contract')result.text+=' You can also review the contract and follow the online signup steps there.';
   result.action='estimate';result.next=['season','includes','payment','coverage'];
 }
 return result;
}
// Portfolio-only adapter: the approved v0.3.17 local engine, without WordPress,
 // Cloudflare, analytics, browser identifiers, or persistence.
function mount(host,config={}){
 const embedded=true, bare=true;
 host.classList.add('ccl-root'); const el=(tag,cls,txt)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
 const btn=(txt,cls,fn)=>{let b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b};
 const logo=()=>{let img=el('img','ccl-logo');img.src=config.logo||host.dataset.logo||'';img.alt='Copper City Landscaping';return img};
 const rules={serviceZips:Array.isArray(config.serviceZips)?config.serviceZips.map(String):defaultZips,snowAvailable:config.snowAvailable!==false};
 let open=embedded,context={...rules,speaker:null,askRoute:false,coverage:'unchecked'},busy=false; 
 const launcher=btn('','ccl-launcher',()=>setOpen(!open));launcher.append(logo(),el('span','ccl-launch-title','Chat with the Girls'),el('span','ccl-launch-icon','↗'));launcher.setAttribute('aria-label','Chat with the Girls — open virtual assistant');launcher.setAttribute('aria-expanded',String(open));
 const panel=el('div','ccl-panel');panel.setAttribute('aria-label','Meet the Girls');panel.setAttribute('role','region');
 const header=el('div','ccl-header');header.append(logo());const title=el('div','ccl-title');title.append(el('strong','','Meet the Girls'),el('span','','COPPER CITY • VIRTUAL ASSISTANT'));header.append(title);
 let reset=btn('↻','ccl-icon-button',()=>{busy=false;context={...rules,askRoute:false,coverage:'unchecked'};input.value='';if(!mapModal.hidden)closeMap();transcript.replaceChildren();welcome();renderMenu(menu);setMenu(false);input.placeholder='Ask us anything about snow blowing…';});reset.setAttribute('aria-label','Start over');header.append(reset);
 let close=btn('×','ccl-icon-button ccl-close',()=>setOpen(false));close.setAttribute('aria-label','Close chat');if(!bare)header.append(close);
 const transcript=el('div','ccl-transcript');transcript.setAttribute('role','log');transcript.setAttribute('aria-live','polite');
 const shortcuts=el('div','ccl-shortcuts');const suggestions=el('div','ccl-suggestions');shortcuts.append(suggestions);shortcuts.hidden=true;suggestions.id='ccl-more-questions';
 const form=el('div','ccl-form');form.setAttribute('role','group');form.setAttribute('aria-label','Ask the Girls');const input=el('input','ccl-input');input.type='text';input.maxLength=300;input.placeholder='Ask us anything about snow blowing…';input.setAttribute('aria-label','Your question');input.autocomplete='off';input.spellcheck=false;input.setAttribute('autocapitalize','off');const send=el('button','ccl-send','↑');send.type='button';send.setAttribute('aria-label','Send message');form.append(input,send);
 let moreButton=null,activeChoices=null,visibleIds=[];
 function setMenu(show){shortcuts.hidden=!show;if(moreButton){moreButton.textContent=show?'Something else −':'Something else +';moreButton.setAttribute('aria-expanded',String(show));}if(show)transcript.scrollTop=transcript.scrollHeight;}
 function clearChoices(){if(activeChoices)activeChoices.remove();activeChoices=null;moreButton=null;visibleIds=[];}
 function showChoices(row,ids){
   clearChoices();const wrap=row.querySelector('.ccl-message-wrap');if(!wrap)return;
   const quick=el('div','ccl-inline-questions ccl-top-questions');
   visibleIds=[...new Set(ids)].filter(id=>options[id]).slice(0,3);visibleIds.forEach(id=>quick.append(btn(options[id],'ccl-chip',()=>ask(options[id],id))));
   moreButton=btn('Something else +','ccl-chip ccl-something-else',()=>setMenu(shortcuts.hidden));moreButton.setAttribute('aria-expanded','false');moreButton.setAttribute('aria-controls','ccl-more-questions');quick.append(moreButton);
   wrap.append(quick);activeChoices=quick;transcript.scrollTop=transcript.scrollHeight;
 }
 const disclaimer=el('div','ccl-disclaimer','Portfolio demo · Local answers only. Enter example questions or streets, not personal details.');
 const mapModal=el('div','ccl-map-modal');mapModal.hidden=true;mapModal.setAttribute('role','dialog');mapModal.setAttribute('aria-modal','true');mapModal.setAttribute('aria-label','Expanded route illustration');const mapTitle=el('strong','ccl-map-title');const mapClose=btn('×','ccl-icon-button',()=>closeMap());mapClose.setAttribute('aria-label','Close route image');const mapHead=el('div','ccl-map-head');mapHead.append(mapTitle,mapClose);const bigMap=el('img','ccl-map-full');mapModal.append(mapHead,bigMap,el('p','ccl-map-caption','Illustrative coverage only. Not to scale or a confirmed route.'));let mapTrigger=null;
 function openMap(name,src,trigger){mapTrigger=trigger;mapTitle.textContent=routeNames[name]+' — general coverage';bigMap.src=src;bigMap.alt=routeNames[name]+' illustrative general coverage';mapModal.hidden=false;mapClose.focus();}
 function closeMap(){mapModal.hidden=true;if(mapTrigger&&mapTrigger.isConnected)mapTrigger.focus();mapTrigger=null;}
 panel.append(header,transcript,shortcuts,form,disclaimer,mapModal);host.append(panel,launcher);
 const mobileView=window.matchMedia('(max-width: 767px), (max-height: 500px) and (pointer: coarse)');
 const visual=window.visualViewport;
 function syncViewport(){
   if(!open||bare||!mobileView.matches){document.documentElement.classList.remove('ccl-chat-scroll-lock');return;}
   const atEnd=transcript.scrollHeight-transcript.scrollTop-transcript.clientHeight<64;
   document.documentElement.classList.add('ccl-chat-scroll-lock');
   host.style.setProperty('--ccl-vh',(visual?visual.height:window.innerHeight)+'px');
   host.style.setProperty('--ccl-vw',(visual?visual.width:window.innerWidth)+'px');
   host.style.setProperty('--ccl-vtop',(visual?visual.offsetTop:0)+'px');
   host.style.setProperty('--ccl-vleft',(visual?visual.offsetLeft:0)+'px');
   if(atEnd||document.activeElement===input)requestAnimationFrame(()=>{transcript.scrollTop=transcript.scrollHeight;});
 }
 window.addEventListener('resize',syncViewport);
 if(visual){visual.addEventListener('resize',syncViewport);visual.addEventListener('scroll',syncViewport);}
 function setOpen(v){
   open=v;panel.hidden=!v;launcher.hidden=v||bare;launcher.setAttribute('aria-expanded',String(v));
   host.classList.toggle('ccl-is-open',v);
   if(!v){input.blur();if(!mapModal.hidden)closeMap();document.documentElement.classList.remove('ccl-chat-scroll-lock');}
   syncViewport();
   
   if(v&&!embedded&&!mobileView.matches)input.focus({preventScroll:true});
 }
 function renderMenu(ids){suggestions.replaceChildren();[...new Set([...ids,...menu,...Object.keys(options)])].forEach(id=>{if(options[id]&&!visibleIds.includes(id))suggestions.append(btn(options[id],'ccl-chip',()=>ask(options[id],id)))});}
 function append(role,text,action,maps=[],speaker,intro=false){const row=el('div','ccl-row '+(role==='user'?'ccl-user':'ccl-agent'));const persona=routeNames[speaker];if(role!=='user'){if(persona){const photo=config.tractorPhotos&&config.tractorPhotos[speaker];const avatar=photo?el('img','ccl-persona-avatar ccl-persona-photo'):el('span','ccl-persona-avatar ccl-persona-'+speaker,personaBadges[speaker]);if(photo){avatar.src=photo;avatar.alt=routeNames[speaker]+' tractor';}else avatar.setAttribute('aria-hidden','true');row.append(avatar);}else row.append(logo());}const wrap=el('div','ccl-message-wrap');if(role!=='user')wrap.append(el('span','ccl-sender',persona?persona.toUpperCase():'THE GIRLS'));const bubble=el('div','ccl-bubble',text);wrap.append(bubble);if(intro&&persona&&config.tractorPhotos&&config.tractorPhotos[speaker]){const portrait=el('img','ccl-tractor-portrait');portrait.src=config.tractorPhotos[speaker];portrait.alt=persona+' — Copper City snow blowing tractor';wrap.append(portrait);}if(maps.length){const gallery=el('div','ccl-map-gallery');maps.filter(n=>routeNames[n]&&config.routeImages&&config.routeImages[n]).forEach(n=>{const src=config.routeImages[n];const tile=btn('','ccl-map-tile',()=>openMap(n,src,tile));tile.setAttribute('aria-label','Enlarge '+routeNames[n]+' route illustration');const pic=el('img','ccl-map-preview');pic.src=src;pic.alt=routeNames[n]+' general coverage diagram';tile.append(pic,el('span','ccl-map-hint','View '+routeNames[n]+' coverage ↗'));gallery.append(tile);});wrap.append(gallery);}if(action){
  const link=btn(action==='estimate'?'Preview estimate handoff ↗':'Preview contact handoff ↗','ccl-action',()=>demoHandoff(action));
  wrap.append(link);
 }row.append(wrap);transcript.append(row);transcript.scrollTop=transcript.scrollHeight;return row;}
 function welcome(){
   const row=append('agent',welcomeMessage);showChoices(row,topQuestions);
   transcript.scrollTop=0;
 }
 function answer(data){
   (data.aside||[]).forEach(x=>append('agent',x.text,null,[],x.speaker));
   const row=append('agent',data.text,data.action,data.maps||[],data.speaker,data.intro);
   context={...rules,askRoute:!!data.askRoute,coverage:data.coverage||context.coverage||'unchecked',offerPrice:!!data.offerPrice,speaker:data.clearSpeaker?null:(data.matched&&data.speaker?data.speaker:context.speaker||null)};
   showChoices(row,context.askRoute?[]:(data.quick||data.next||topQuestions));
   
   
   
   
   input.placeholder=context.askRoute?'Try Potter Road, Lee Center or 13440…':'Ask us anything about snow blowing…';
   renderMenu(data.next||menu);
 }
 function demoHandoff(action){
   setMenu(false);
   clearChoices();
   append('user',action==='estimate'?'Preview the estimate handoff':'Preview the contact handoff');
   const text=action==='estimate'
     ?'In the production assistant, this is where an eligible visitor can continue to the instant estimator: confirm their service area, enter driveway dimensions and layout, review a preliminary seasonal price, then review the contract. This portfolio demo stops here. No price is calculated, no form opens, and nothing is submitted.'
     :'In the production assistant, existing-account or special requests go to Copper City’s contact options. This portfolio demo stops here; it does not open email or contact the business.';
   answer({speaker:context.speaker||'cheech',text,next:['season','coverage','routes']});
 }
 // Typed questions are resolved locally but never echoed verbatim or retained.
 // Exact public choices and a small set of safe example location labels are visible.
 function displayQuestion(q,id,intent){
   if(intent==='private')return 'Private details hidden';
   if(id&&options[id])return options[id];
   const norm=normalize(q);
   if(/^(?:rome|lee center|utica|fort drum)(?: ny| new york)?$/.test(norm))return q;
   if(/^(?:potter road|hawkins corners road|delta terrace|lower new delta terrace|new delta terrace|route 26|turin road|thomas road|floyd avenue|downtown rome|south rome)(?: (?:rome|lee center)(?: ny)?)?$/.test(norm))return q;
   if(defaultZips.includes(norm))return norm;
   return options[intent]||'Typed question (not retained)';
 }
 function ask(raw,id){
   const q=String(raw||'').trim();
   if(!q||busy)return;
   input.value='';setMenu(false);clearChoices();
   const localIntent=id||classify(q,context);
   append('user',displayQuestion(q,id,localIntent));
   const local=resolve(q,context,localIntent);
   if(local){answer(local);return;}
   if(addressLike(q)){answer(addressResult(q,context));return;}
   if(context.askRoute&&!questionLike(q)){
     answer({speaker:'cheech',text:'Try an example street or town (no house number), or choose Something else to find a topic.',askRoute:true,next:menu});return;
   }
   const fallback=resolve(q,context,'misc');
   answer({...fallback,text:'The live assistant can use an optional AI classifier for unfamiliar wording. This demo has no AI connection. '+fallback.text});
 }
 function sendTyped(){const q=input.value.trim();if(!q||busy)return;ask(q);if(mobileView.matches)input.blur();else input.focus({preventScroll:true});}
 // Explicit interactions work in sandboxed HTML previews without permission to submit forms.
 send.addEventListener('click',sendTyped);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();sendTyped();}});
 host.addEventListener('keydown',e=>{if(!mapModal.hidden&&(e.key==='Escape'||e.key==='Tab')){e.preventDefault();if(e.key==='Escape')closeMap();else mapClose.focus();}});welcome();renderMenu(menu);setOpen(open);
 return {ask,resolve};
}
return {mount,resolve,classify,faq,options,menu};
});
