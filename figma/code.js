const data=`GramConnect|RANIPET • TAMIL NADU|Support for your family|Explore welfare schemes in your language.|Get started:1|English / தமிழ்:1|Browse as guest:5
Choose language|LANGUAGE|Welcome to GramConnect|Choose a language to begin.|English:2|தமிழ் / தமிழில் தொடங்கவும்:16
Welcome|GUEST ACCESS|Explore privately|Try the demo without personal details.|Continue as guest:3|Browse first / See all categories:5
Your profile|SAMPLE HOUSEHOLD|Ramesh, 62|Arcot • Ranipet district|View dashboard:4|Occupation / Farmer|Annual income / ₹80,000|Household status / To be confirmed:8
Hi, Ramesh|ARCOT • RANIPET|Find support for you|Explore your personalised shortlist.|My matches:6|Browse schemes / Agriculture, education and more:5|Voice search / Ask in Tamil or English:10|Nearby centres / Find in-person help:11|My applications / Track your progress:14
Browse schemes|DIRECTORY|Social security|Explore pension support for older adults.|Old-age pension:7|Agriculture / PM-KISAN:17|Housing / Rural homes:18|Education / Scholarships:19|Voice search / Try a sample question:10
Your matches|SAMPLE PROFILE|Old-age pension|Two questions left to check.|Check eligibility:8|Pension details / Review scheme information:7|PM-KISAN / Check land and family rules:17|Rural housing / Review housing criteria:18|Profile / Review your details:3
Old-age pension|SOCIAL SECURITY|Pension support|Indira Gandhi National Old Age Pension|Check eligibility:8|Age / 60 years or older|Household / Below poverty line and destitute|Prepare for a visit / Example checklist:9|Saved offline / View collection:12
Eligibility check|QUESTION 1 OF 2|Below poverty line?|Is your household listed as BPL?|Yes, continue:20|No / Review criteria:21|Unsure / Find local help:11
My checklist|EXAMPLE • VERIFY AT CENTRE|2 of 3 items ready|Check the official list before travelling.|Find a centre:11|Identity proof / Ready|Age proof / Ready|BPL record / To confirm|My applications / View progress:14
Voice search|SIMULATED INPUT|“Old-age pension”|We found a pension scheme to explore.|See details:7|Try Tamil / முதியோர் ஓய்வூதியம்:23|Browse instead / All categories:5
Nearby centres|SAMPLE DISTANCES|Arcot, Ranipet|Illustrative locations for this demo.|Visit checklist:9|A   e-Sevai centre / 1.2 km|B   Taluk office / 3.4 km|C   Service centre / 5.1 km
Saved schemes|OFFLINE COLLECTION|Old-age pension|Saved for reading without a connection.|Read details:7|Checklist / 2 of 3 items ready:9|PM-KISAN / Saved for later:17
Alerts|PERSONAL REMINDERS|Prepare for your visit|One item still needs confirmation.|Open checklist:9|Profile incomplete / Answer two questions:8|Offline copy ready / See saved schemes:12
My applications|PERSONAL TRACKER|Old-age pension|Your own notes • No official status feed|View checklist:9|Scheme saved / Complete:12|Documents / In progress:9|Submit at centre / Pending:11|Department decision / Awaiting submission
Settings|PREFERENCES|Guest profile|Ramesh • Arcot|View profile:3|Language / English and Tamil:1|Downloads / Saved schemes:12|Reminders / View alerts:13|End demo / Back to start:0
வணக்கம்|தமிழ்|அரசுத் திட்டங்கள்|உதவித் திட்டங்களை அறியவும்|ஓய்வூதியம்:23|English / Change language:1
PM-KISAN|AGRICULTURE|Farmer income support|Review family and land records.|Find local help:11|Ask about / Land ownership rules|Check / Exclusion criteria|More schemes / Browse categories:5
Rural housing|HOUSING|Housing assistance|Explore support for rural homes.|Find local help:11|Ask about / Current housing conditions|Check / Local selection process|More schemes / Browse categories:5
Scholarships|EDUCATION|Student support|Explore help with education costs.|Find local help:11|Ask about / Course and income rules|Check / Application dates|More schemes / Browse categories:5
Eligibility check|QUESTION 2 OF 2|Without support?|Do you meet the destitution criterion?|Yes, see result:22|No / Review criteria:21|Unsure / Ask an officer:11
Review answers|SCREENING RESULT|Criteria not met|An answer conflicts with a condition.|Try again:8|Age / 60 years or older|Household / Below poverty line and destitute|Ask for help / Confirm with an officer:11|Other schemes / Browse alternatives:5
Your result|SCREENING ONLY|Potential match|The department decides approval.|Prepare documents:9|Age / 62 years|Household / BPL and destitute • Self-reported|Where to apply / Find a centre:11
ஓய்வூதியம்|தமிழ்|முதியோர் உதவி|வயது 60 அல்லது அதற்கு மேல்|முகப்பு:16|தகுதி / வறுமைக் கோட்டிற்குக் கீழ்|தகுதி / ஆதரவற்றவர்|English / View details:7`.split('\n').map(s=>s.split('|'))
const art='<svg xmlns="http://www.w3.org/2000/svg" width="346" height="84"><circle cx="285" cy="36" r="30" fill="#ffbd61"/><path fill="#599d80" d="M0 60Q92 9 200 55Q290 14 346 35V84H0Z"/><path fill="#fff2ca" d="M223 39h46v27h-46z"/><path fill="#ef7951" d="M215 40l20-17h25l17 17z"/><path fill="#184338" d="M237 48h10v18h-10zM193 60V25h5v35z"/><ellipse cx="195" cy="25" rx="13" ry="22" fill="#92ca74"/><path fill="#b8df87" d="M0 49Q155 40 287 84H0Z"/><path fill="#71b675" d="M96 84Q256 45 346 53V84Z"/><path fill="#ffe2a7" d="M234 61Q246 68 197 84H161Q238 66 226 61Z"/></svg>'
const ink='#102C3B',teal='#006957',mint='#D5F3E6',sun='#FFCA65',paper='#F3F7F6',white='#FFFFFF',mut='#506674',line='#DAE6E4'
const paths={
home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',
grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
save:'M5 3H19V21L12 16L5 21Z',
user:'M4 21Q4 14 12 14T20 21M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0',
pin:'M12 22Q4 14 4 10a8 8 0 1 1 16 0Q20 14 12 22ZM15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
mic:'M9 6a3 3 0 1 1 6 0V12a3 3 0 1 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18V22',
leaf:'M5 19Q0 6 21 3Q21 24 5 19L15 10M5 19L2 22',
book:'M12 20L2 17V4L12 7L22 4V17ZM12 7V20',
heart:'M12 21L4 13C-2 5 7 0 12 7C17 0 26 5 20 13Z',
arrow:'M4 12H20M13 5L20 12L13 19',back:'M20 12H4M11 5L4 12L11 19',next:'M9 6L15 12L9 18',
bell:'M3 18H21L18 14V9a6 6 0 0 0-12 0V14ZM10 21H14',
check:'M4 12L10 18L20 6',doc:'M5 3H15L20 8V21H5ZM9 11H16M9 15H16',
info:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 11V16M12 7V7.2'}
const screens=data.map(([title,tag,h,d,cta,...rows],i)=>{
let a=[],box=(x,y,b,k,r,c,t)=>a.push({x,y,b,k,r,c,t}),txt=(s,x,y,z,c=ink,bold=true,max=368-x)=>a.push({s,x,y,z,c,bold,max}),svg=(art,x,y)=>a.push({art,x,y}),icon=(name,x,y,c=teal,size=24)=>svg('<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24"><path d="'+paths[name]+'" fill="none" stroke="'+c+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',x,y)
let btn=(s,t,y=675,c=teal)=>{box(22,y,346,56,16,c,t);txt(s,42,y+17,17,c===sun?ink:white);icon('arrow',322,y+16,c===sun?ink:white)}
let row=(s,q,t,y,name='doc',bg=mint)=>{box(22,y,346,76,16,white,t);box(36,y+16,44,44,14,bg);icon(name,46,y+26,ink);txt(s,94,y+(q?14:26),16,ink,true,237);if(q)txt(q,94,y+39,14,mut,false,240);if(t!=null)icon('next',335,y+28,mut,19)}
let split=s=>{let [p,t]=s.split(':');return [p,t?+t:null]}
let [label,to]=split(cta),dark=i===0||i===4
box(0,0,390,844,0,paper)
if(dark)box(0,0,390,i?220:460,0,ink)
txt('9:41',24,13,14,dark?white:ink);txt('4G   ▰',312,13,14,dark?white:ink)
if(!i){
box(24,75,46,46,15,sun);icon('leaf',34,85,ink,26);txt('GramConnect',83,82,24,white)
txt('Welfare schemes,',23,174,37,white);txt('within reach.',23,222,38,sun)
txt('Discover support for your household',24,294,17,white,false);txt('in English or Tamil.',24,320,17,white,false)
svg(art.replace('width="346" height="84"','width="390" height="95" viewBox="0 0 346 84"'),0,365)
row('Explore as a guest','No sign-in needed',5,494,'grid');row('தமிழில் தொடங்கவும்','Continue in Tamil',16,582,'book','#FFECC6');btn(label,to,693);txt('Independent student prototype',87,779,14,mut,false);return a}
if(i===4){
txt('Vanakkam, Ramesh',22,57,25,white);icon('pin',22,98,sun,18);txt('Arcot, Ranipet',47,98,15,white,false)
box(317,55,48,48,24,'#254556',13);icon('bell',329,67,white);box(348,65,9,9,5,sun)
box(22,141,346,185,20,teal,6);txt('Find your schemes',41,163,23,white);txt('See matches for your profile.',41,199,15,white,false);svg(art,22,242);box(40,232,154,45,22,sun);txt('View matches',54,245,15);icon('arrow',164,245,ink,18)
txt('Quick access',22,353,20)
;['Schemes','Voice','Centres','Tracker'].forEach((s,j)=>{let x=22+j*89;box(x,394,79,87,16,white,[5,10,11,14][j]);icon(['grid','mic','pin','doc'][j],x+27,408,teal,25);txt(s,x,446,13,ink,true,79);a[a.length-1].center=true})
txt('Continue where you left off',22,519,19)
row('Old-age pension','2 questions remaining',8,560,'heart','#FFE8DC');row('Document checklist','2 of 3 items ready',9,646,'check')
}else{
let back=[0,0,1,2,0,4,4,5,7,7,4,4,4,4,4,4,1,5,5,5,8,8,20,16][i]
box(20,48,46,46,23,white,back);icon('back',31,59,ink);txt(title,78,58,20,ink,true,232)
box(320,48,48,46,23,white,i===16||i===23?1:13);if(i===16||i===23)txt('EN',333,61,15);else icon('bell',332,59)
txt(tag,23,123,12,teal)
if(i===5){
txt('What do you need?',22,158,29);txt('Choose a category to explore.',22,206,16,mut,false)
;['Pension','Agriculture','Housing','Education'].forEach((s,j)=>{let x=22+j%2*179,y=261+Math.floor(j/2)*164;box(x,y,167,150,20,[mint,'#FFECC6','#DCEBFF','#EEE5FA'][j],[7,17,18,19][j]);icon(['heart','leaf','home','book'][j],x+18,y+21,ink,34);txt(s,x+17,y+82,19);txt(['Older adults','Farm support','Rural homes','Scholarships'][j],x+17,y+112,14,mut,false)})
row('Try voice search','Listen to a sample query',10,613,'mic')
}else if(i===8||i===20){
box(22,157,346,7,3,line);box(22,157,i===8?173:346,7,3,teal)
txt('Old-age pension',22,217,16,teal);txt(i===8?'Is your household listed':'Do you meet the',22,262,26);txt(i===8?'as below poverty line?':'destitution condition?',22,298,26)
txt('You can ask for help if you are unsure.',22,366,15,mut,false)
btn(label,to,445);row('No','Review the conditions',21,518,'info','#FFECC6');row('I’m not sure','Find a service centre',11,609,'pin')
}else if(i===1||i===2){
box(22,173,346,171,18,ink);txt('GramConnect',42,201,27,white);svg(art,22,260)
txt(i===1?'Choose your language':'Explore as a guest',22,387,26);txt(d,22,434,16,mut,false)
btn(label,to,505);row(i===1?'தமிழ்':'Browse all schemes',i===1?'தமிழில் தொடங்கவும்':'Skip the sample profile',i===1?16:5,582,'book')
}else{
let y=294
if(i===11){
svg('<svg xmlns="http://www.w3.org/2000/svg" width="346" height="157"><rect width="346" height="157" rx="18" fill="#D9EBDD"/><path d="M-1 120L346 33M98 0L156 157M210 0L187 157M0 38L346 113" stroke="white" stroke-width="10"/><path d="M270 0Q215 74 320 157" stroke="#85C6E4" stroke-width="16" fill="none"/></svg>',22,157)
;[[76,65],[174,27],[238,92]].forEach(([x,v],j)=>{box(x,157+v,32,32,16,ink);txt('ABC'[j],x+10,163+v,16,white)})
txt('Arcot • Illustrative map',22,325,14,mut);y=363
}else if(i===10){
box(130,166,130,130,65,mint);box(151,187,88,88,44,teal);icon('mic',174,210,white,42);txt(h,69,323,24);txt(d,45,372,16,mut,false);y=431
}else{
let result=i===21||i===22
box(22,158,346,120,18,i===21?'#FFE8CD':result||i===9?mint:ink)
txt(h,39,178,22,result||i===9?ink:white,true,310);txt(d,39,214,15,result||i===9?ink:white,false,312)
if(i===9||i===14){box(40,249,307,7,3,line);box(40,249,i===9?204:153,7,3,teal)}
else{box(40,249,36,4,2,result?teal:sun)}
txt(({3:'Profile details',6:'Explore your options',7:'Conditions and next steps',9:'Before your visit',12:'Available offline',13:'Earlier reminders',14:'Application steps',15:'Your preferences',17:'Questions for your visit',18:'Questions for your visit',19:'Questions for your visit',21:'Check these conditions',22:'Based on your answers'})[i]||'GramConnect',22,301,18);y=339}
rows.forEach((s,j)=>{let [p,t]=split(s),[u,v]=p.split(' / ');row(u,v,t,y+j*82,i===11?'pin':i===9||i===14?j<2?'check':'doc':({7:'heart',17:'leaf',18:'home',19:'book',3:'user',11:'pin',12:'save',13:'bell',5:'grid',1:'book'})[t]||['doc','user','info','save'][j],i===9||i===14?j<2?mint:'#FFECC6':['#E0F4EF','#FFECC6','#E2ECFB','#EEE5FA'][j])})
btn(label,to,680)
}}
if(i>2){
box(0,757,390,87,0,white)
;[4,5,12,15].forEach((t,j)=>{let x=7+j*95,active=t===i||t===5&&[7,17,18,19].includes(i);box(x,765,90,60,17,active?mint:white,t);icon(['home','grid','save','user'][j],x+33,771,active?teal:mut);txt(['Home','Explore','Saved','Settings'][j],x,800,13,active?teal:mut,true,90);a[a.length-1].center=true})}
box(130,832,130,4,2,ink);return a})
async function run(){
let font=style=>({family:'Inter',style})
for(let style of ['Regular','Bold'])await figma.loadFontAsync(font(style))
let ta=(await figma.listAvailableFontsAsync()).find(f=>/Tamil|Nirmala UI/.test(f.fontName.family)&&f.fontName.style==='Regular')
if(ta)await figma.loadFontAsync(ta.fontName)
let page=figma.createPage();page.name='GramConnect • V2';await figma.setCurrentPageAsync(page)
let frames=data.map(([name],i)=>{let f=figma.createFrame();f.name=(i+1)+' • '+name;f.resize(390,844);f.x=i%4*468;f.y=Math.floor(i/4)*940;return f})
for(let i=0;i<screens.length;i++){
let f=frames[i]
for(let o of screens[i]){
let n=o.art?figma.createNodeFromSvg(o.art):o.s?figma.createText():figma.createRectangle()
f.appendChild(n)
if(o.s){n.fontName=ta&&/[஀-௿]/.test(o.s)?ta.fontName:font(o.bold?'Bold':'Regular');n.fontSize=o.z;n.characters=o.s;while(n.width>o.max&&n.fontSize>12)n.fontSize=n.fontSize-1;if(o.center)o.x+=(o.max-n.width)/2}
else if(!o.art){n.resize(o.b,o.k);n.cornerRadius=o.r}
if(o.c){let [r,g,b]=o.c.slice(1).match(/../g).map(v=>parseInt(v,16)/255);n.fills=[{type:'SOLID',color:{r,g,b}}]}
n.x=o.x;n.y=o.y}
for(let o of screens[i].filter(o=>o.t!=null&&o.t!==i)){
let n=figma.createRectangle();f.appendChild(n);n.name='Go to '+data[o.t][0];n.resize(o.b,o.k);n.x=o.x;n.y=o.y;n.fills=[{type:'SOLID',color:{r:1,g:1,b:1},opacity:0}]
await n.setReactionsAsync([{trigger:{type:'ON_CLICK'},actions:[{type:'NODE',destinationId:frames[o.t].id,navigation:'NAVIGATE',transition:null}]}])}}
page.flowStartingPoints=[{nodeId:frames[0].id,name:'Start here'},{nodeId:frames[4].id,name:'Dashboard'}];figma.viewport.scrollAndZoomIntoView(frames.slice(4,7));figma.closePlugin('GramConnect ready')}
if(typeof figma!=='undefined')run().catch(e=>figma.closePlugin(String(e)))
else module.exports={screens,data}

