/* ASCEND v1: pure progression and scheduling functions. */
(function(root){
const A={STR:['Strength','Fitness & core',['Endurance','Core stability','Progressive strength','Athletic physique']],AGI:['Agility','Bouldering',['Footwork','Hip positioning','Dynamic movement','Climbing mastery']],WIS:['Wisdom','Teaching',['Knowledge','Understanding','Illustration','Teaching mastery']],EMP:['Empathy','Student care',['Connection','Active listening','Mentorship','Meaningful support']],INT:['Intelligence','Career',['Competency','Strategy','Leadership','Regional expertise']],CHA:['Charisma','Articulation',['Clarity','Structure','Confidence','Influence']],BND:['Bond','Dog & partner',['Presence','Connection','Understanding','Meaningful relationships']],VIT:['Vitality','Recovery',['Routine','Balance','Resilience','Sustainable lifestyle']]};
const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const titles=['Sanctuary','Warrior’s Training','The Instructor','Strength Awakening','Strategic Growth · WFH','Warrior’s Balance','The Mentor'];
const ranks=[['E',1,'The Awakening',0],['D',5,'The Disciplined',3],['C',10,'The Rising',4],['B',15,'The Elite',5],['A',20,'The Ascendant',6],['S',30,'The Sovereign',8]];
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Melbourne',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dateObj=d=>new Date(d+'T12:00:00Z');
const addDays=(d,n)=>{let x=dateObj(d);x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)};
const dayOf=d=>dateObj(d).getUTCDay();
const weekOf=d=>addDays(d,-((dayOf(d)+6)%7));
const distance=(a,b)=>Math.round((dateObj(b)-dateObj(a))/86400000);
const q=(id,name,detail,attr,xp,priority='core',tag='')=>({id,name,detail,attr,xp,priority,tag});
const common=[q('dog','Companion mission','Dedicated dog walk or enrichment','BND',10,'core','dog'),q('voice','Voice of authority','10 min structured speaking practice','CHA',10,'core','articulation'),q('recovery','Restoration protocol','Regular meals, hydration and sleep routine','VIT',10,'core','recovery'),q('partner','Connection protocol','10–15 min of mutual, phone-free time','BND',10,'side','partner')];
const work=q('work','Knowledge acquisition','20–25 min professional development during work','INT',15,'core','career');
const teach=q('teach','Instructor’s path','15–20 min lesson study or rehearsal','WIS',20,'core','teaching');
const climb=q('climb','Gravity training','Bouldering with deliberate technique practice; reschedule if class overlaps','AGI',25,'side','bouldering');
const gym=(d)=>q('gym','Warrior’s training',d,'STR',25,'core','fitness');
const templates=[
[q('reset','Sanctuary reset','Church commitments, plan week, gentle recovery','VIT',15,'core','recovery'),q('review','Weekly reflection','Review teaching and plan next week','WIS',15,'side','teaching')],
[gym('Lower body + core; 6:15 am if feasible'),work,teach],
[teach,work,q('class','Instructor mission','Attend or deliver scheduled Bible class','WIS',25,'core','teaching'),climb],
[gym('Upper body + core; 6:15 am if feasible'),work,q('student','Mentor connection','Consent-based check-in or meeting','EMP',25,'side','student')],
[work,teach,q('class','Instructor mission','Scheduled Bible class; WFH today','WIS',25,'core','teaching'),climb],
[gym('Full body + core; allow recovery'),work,q('date','Shared adventure','Intentional date or shared activity','BND',20,'side','partner')],
[q('student','Mentor connection','Student meeting or check-in if welcome','EMP',25,'core','student'),q('class','Instructor mission','Scheduled Bible class','WIS',25,'core','teaching'),climb,q('adventure','Companion adventure','Longer dog outing if weather permits','BND',15,'side','dog')]
].map(a=>[...common,...a.map(q=>q.id==='teach'&&a.filter(x=>x.priority==='core').length>2?{...q,priority:'side'}:q)]);
const campaigns=[
{id:'wedding',name:'Operation: Wedding Radiance',end:'2027-02-28',xp:300,title:'Radiant Warrior',attr:'STR',desc:'Build consistency, strength, posture and confidence. Appearance is not a pass/fail condition.',steps:[['fitness',18,'Complete 18 fitness quests'],['recovery',20,'Complete 20 recovery habits']]},
{id:'summit',name:'Conquer the Summit',end:'2027-12-31',xp:400,title:'Gravity Breaker',attr:'AGI',desc:'Develop deliberate climbing technique and compare your grade baseline.',steps:[['bouldering',60,'Complete 60 climbing quests'],['log:bouldering',12,'Record 12 climbing logs']]},
{id:'wisdom',name:'The Master of Wisdom',end:'2027-12-31',xp:400,title:'Enlightened Mentor',attr:'WIS',desc:'Grow as a teacher and support students with respect for their boundaries.',steps:[['teaching',80,'Complete 80 teaching quests'],['student',20,'Complete 20 student-care quests'],['articulation',80,'Complete 80 articulation quests']]},
{id:'strategy',name:'Rise of the Strategist',end:'2027-12-31',xp:500,title:'Strategic Commander',attr:'INT',desc:'Build a portfolio of non-confidential career achievements.',steps:[['career',100,'Complete 100 career-development quests'],['log:career',12,'Record 12 career logs']]},
{id:'guardian',name:'Guardian of the Sanctuary',end:'2027-12-31',xp:400,title:'Guardian',attr:'BND',desc:'Nurture wellbeing, dog companionship and mutually enjoyable connection.',steps:[['dog',150,'Complete 150 dog-care quests'],['partner',80,'Complete 80 connection quests'],['recovery',120,'Complete 120 recovery quests']]},
{id:'sovereign',name:'The Sovereign Awakening',end:'2027-12-31',xp:500,title:'Sovereign',attr:'VIT',desc:'Final review of sustainable progress toward physique, skill and life goals.',steps:[['boss',5,'Clear the five other campaigns'],['reflection',10,'Complete 10 monthly reflections']]}
];
const rewards=[{id:'coffee',name:'Favourite café drink',cost:100,budget:'Low cost'},{id:'movie',name:'Movie night',cost:200,budget:'Budgeted'},{id:'leisure',name:'Optional leisure activity',cost:250,budget:'Free'},{id:'book',name:'New book',cost:400,budget:'Budgeted'},{id:'spa',name:'Massage or spa',cost:1000,budget:'Budgeted'},{id:'gear',name:'Climbing equipment',cost:1500,budget:'Budgeted'}];
const logTypes={fitness:['Workout / exercise','Duration or sets / reps','Strength, energy, optional waist cm'],bouldering:['Grade / problem','Attempts / sends','Technique or lesson'],teaching:['Topic','Practice / delivery duration','Feedback or improvement'],student:['Support activity (no names)','Duration / count','Reflection (non-identifying)'],career:['Competency / achievement','Duration / outcome','Next step (no corporate details)'],articulation:['Speaking topic','Duration / filler-word count','Clarity / next improvement'],dog:['Activity','Duration','Enrichment / enjoyment'],partner:['Shared activity','Duration','Personal reflection'],recovery:['Recovery activity','Sleep / energy','Reflection']};
const reflectionQs=['Fitness, strength and energy','Bouldering technique and progress','Teaching improvement','Meaningful student support','Career achievements','Articulation and confidence','Quality time with dog','Mutual relationship connection','What I am proud of','Priority for next month'];
const defaults=()=>({name:'Player',start:'2027-01-01',wedding:'2027-02-28',wfh:4,templates:JSON.parse(JSON.stringify(templates)),rewards:JSON.parse(JSON.stringify(rewards)),campaignOverrides:{},equipped:''});
const validDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(dateObj(d))&&dateObj(d).toISOString().slice(0,10)===d;
function newDay(date,s,energy='normal'){let source=s.templates[dayOf(date)]||[];let base=source.map(x=>({...x,basePriority:x.priority,status:'open'}));if(energy==='recovery')base=base.map(x=>({...x,priority:['dog','recovery'].includes(x.tag)?'core':'side'}));return {date,energy,quests:base,journal:'',mood:'',saved:false};}
const earned=q=>q.status==='done'?q.xp:q.status==='partial'?Math.floor(q.xp/2):0;
function dayXP(d){return Math.min(120,(d.quests||[]).reduce((s,q)=>s+earned(q),0));}
function xpForLevel(l){let n=Math.max(0,l-1);return 200*n+25*n*(n-1)}
function levelOf(xp){let l=1;while(xpForLevel(l+1)<=xp)l++;return l;}
function getCampaigns(s){return campaigns.map(c=>({...c,...(s.campaignOverrides?.[c.id]||{}),end:c.id==='wedding'?s.wedding:(s.campaignOverrides?.[c.id]?.end||c.end)}));}
function compute(records,s,now=today()){
 const all=Object.values(records).filter(r=>r&&!r.deleted),eligible=d=>d>=s.start&&d<=now;
 const ds=all.filter(r=>r.kind==='day'&&eligible(r.data.date)).map(r=>r.data);let xp=0,attr=Object.fromEntries(Object.keys(A).map(k=>[k,0])),counts={},active=new Set();
 for(const d of ds){let left=120;for(const q of d.quests||[]){let e=Math.min(left,earned(q));left-=e;xp+=e;if(A[q.attr])attr[q.attr]+=e;if(q.status==='done'&&q.tag)counts[q.tag]=(counts[q.tag]||0)+1;}if(dayXP(d)>0||d.energy==='recovery'&&d.saved)active.add(d.date);}
 const logs=all.filter(r=>r.kind==='log'&&eligible(r.data.date));for(const r of logs)counts['log:'+r.data.type]=(counts['log:'+r.data.type]||0)+1;
 const bosses=all.filter(r=>r.kind==='boss'&&eligible(r.data.date));for(const r of bosses){xp+=r.data.xp||0;if(A[r.data.attr])attr[r.data.attr]+=r.data.xp||0;}
 counts.boss=bosses.filter(r=>r.id!=='sovereign'&&!r.id.startsWith('week-')&&!r.id.startsWith('month-')).length;
 counts.reflection=all.filter(r=>r.kind==='reflection'&&r.id>=s.start.slice(0,7)&&r.id<=now.slice(0,7)&&r.data.answers.some(a=>a.trim())).length;
 const l=levelOf(xp),balance=Object.values(attr).filter(x=>x>=100).length,rank=[...ranks].reverse().find(r=>l>=r[1]&&balance>=r[3]);
 let streak=0,at=active.has(now)?now:addDays(now,-1);while(active.has(at)){streak++;at=addDays(at,-1)}
 let best=0,run=0,prev='';for(const d of [...active].sort()){run=prev&&distance(prev,d)===1?run+1:1;best=Math.max(best,run);prev=d;}
 const spent=all.filter(r=>r.kind==='redemption').reduce((a,r)=>a+r.data.cost,0);
 return {xp,level:l,rank,attr,counts,ds,active,streak,best,bosses,logs,spent,crystals:Math.floor(xp/5)-spent,next:xpForLevel(l+1)-xpForLevel(l),within:xp-xpForLevel(l)};
}
const achievements=[['first','First Awakening',m=>m.xp>0,'Earn your first XP'],['seven','Iron Discipline',m=>m.best>=7,'7 active days in a row'],['thirty','Unbreakable',m=>m.best>=30,'30 active days in a row'],['iron','Iron Warrior',m=>(m.counts.fitness||0)>=50,'50 fitness quests'],['gravity','Gravity Breaker',m=>(m.counts['log:bouldering']||0)>=12,'12 climbing logs'],['sage','The Sage',m=>(m.counts.teaching||0)>=20,'20 teaching quests'],['mentor','The Mentor',m=>(m.counts.student||0)>=20,'20 student-care quests'],['voice','Voice of Authority',m=>(m.counts.articulation||0)>=100,'100 articulation quests'],['strategy','Master Strategist',m=>(m.counts['log:career']||0)>=12,'12 career logs'],['dog','Loyal Guardian',m=>(m.counts.dog||0)>=100,'100 dog quests'],['heart','Heart of Gold',m=>(m.counts.partner||0)>=20,'20 partner quests'],['hidden','Hidden: Balanced Awakening',m=>Object.values(m.attr).every(x=>x>=100),'Secret'],['s','The Sovereign',m=>m.rank[0]==='S','Achieve S-Rank']];
const api={A,days,titles,ranks,uid,today,addDays,dayOf,weekOf,distance,validDate,defaults,newDay,earned,dayXP,xpForLevel,levelOf,getCampaigns,compute,achievements,logTypes,reflectionQs};if(typeof module!=='undefined')module.exports=api;root.ASCEND=api;
})(globalThis);
