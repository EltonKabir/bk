const fail=(msg)=>{throw new Error(msg)};
const clean=(s)=>String(s??'').trim().replace(/\s+/g,' ').slice(0,40);
const key=s=>clean(s).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
const uid=()=>crypto.randomUUID();
const rand=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const integer=(n,min,max,def)=>Number.isInteger(n)&&n>=min&&n<=max?n:def;
export const roomCode=()=>String(100000+Math.floor(rand()*900000));
export const makeToken=()=>uid()+uid();
const duration=s=>s.settings.seconds*1000;
const person=(s,id)=>s.players.find(p=>p.id===id);
const side=(s,p)=>s.settings.mode==='team'?p.team:p.id;
const explaining=s=>person(s,s.order[s.turn%s.order.length]);
const score=(s,id)=>s.scores[id]??0;
const elig=(s,p)=>p.id!==explaining(s)?.id&&(s.settings.mode!=='team'||p.team===explaining(s)?.team);
export function create(name,settings,bank,now=Date.now()){
 name=clean(name);if(!name)fail('Ange ditt namn.');
 const mode=settings?.mode==='team'?'team':'individual';
 const list=[...new Map(bank.filter(x=>typeof x==='string'&&clean(x)).map(x=>[key(x),clean(x)])).values()].slice(0,4000);
 if(list.length<10)fail('Kändisbanken är för liten.');
 const host={id:uid(),token:makeToken(),name,team:0,passes:0,correct:0,explained:0,stolen:0,lost:0,thieves:0};
 return {channel:'bk-'+uid(),host:host.id,players:[host],settings:{mode,seconds:integer(settings.seconds,0,600,120),rounds:integer(settings.rounds,0,100,5),passes:integer(settings.passes,-1,100,-1),thieves:settings.thieves!==false,teams:integer(settings.teams,2,12,2)},phase:'lobby',deck:shuffle(list),used:[],passed:[],scores:{},order:[],turn:0,card:null,buzz:null,blocked:[],deadline:null,remaining:0,saved:{},undo:null,expires:now+12*3600000,created:now,activity:now,version:0};
}
export function authenticate(s,token){return s.players.find(p=>p.token===token)}
export function join(s,name,now=Date.now()){
 if(s.phase!=='lobby')fail('Spelet har redan startat.');
 if(s.players.length>=40)fail('Sessionen är full.');
 name=clean(name);if(!name||s.players.some(p=>key(p.name)===key(name)))fail('Välj ett ledigt namn.');
 const p={id:uid(),token:makeToken(),name,team:s.players.length%s.settings.teams,passes:0,correct:0,explained:0,stolen:0,lost:0,thieves:0};
 s.players.push(p);s.activity=now;s.version++;return p;
}
function draw(s,allowThief=true){
 s.buzz=null;s.blocked=[];
 const p=explaining(s);
 if(allowThief&&s.settings.thieves&&rand()<(0.02+rand()*0.06)){
  s.card={id:uid(),thief:true};p.thieves++;const k=side(s,p);s.saved[k]=(s.saved[k]||0)+1;return;
 }
 const can=s.deck.findIndex(n=>!s.passed.some(x=>x.name===n&&x.player===p.id));
 if(can<0){s.card=null;s.phase='exhausted';s.deadline=null;return}
 const [name]=s.deck.splice(can,1);s.card={id:uid(),name};
}
function ready(s){
 s.phase='ready';s.card=null;s.buzz=null;s.blocked=[];s.deadline=null;s.remaining=duration(s);s.passesLeft=s.settings.passes;s.undo=null;
}
function settle(s){
 const p=explaining(s),k=side(s,p);s.deadline=null;s.card=null;s.buzz=null;s.undo=null;
 s.phase=(s.saved[k]>0&&Object.keys(s.scores).some(x=>String(x)!==String(k)&&score(s,x)>0))?'steal':'summary';
}
function finish(s){
 s.phase='finished';s.card=null;s.buzz=null;s.deadline=null;s.undo=null;
}
function expired(s,now){
 if(s.phase==='play'&&s.deadline!==null&&now>=s.deadline){s.remaining=0;s.deadline=null;s.phase=s.card&&!s.card.thief?'last':'summary';if(s.phase==='summary')settle(s);return true}
 return false;
}
export function tick(s,now=Date.now()){if(expired(s,now)){s.version++;s.activity=now;return true}return false}
function snapshot(s){let {undo,...x}=s;return structuredClone(x)}
function keepUndo(s,now){s.undo={state:snapshot(s),remaining:s.deadline===null?s.remaining:Math.max(0,s.deadline-now)}}
function consume(s,p,now,award){
 keepUndo(s,now);
 if(award){const winner=person(s,s.buzz);const k=side(s,winner);s.scores[k]=score(s,k)+1;winner.correct++;p.explained++}
 if(s.card?.name)s.used.push(s.card.name);
 if(s.phase==='last'){settle(s);return}
 draw(s);
}
export function command(s,token,m,now=Date.now()){
 const p=authenticate(s,token);if(!p)fail('Anslut igen.');
 const type=m.type;const host=p.id===s.host;
 tick(s,now);
 const active=explaining(s)?.id===p.id;
 const require=(ok,msg='Det går inte just nu.')=>{if(!ok)fail(msg)};
 const card=()=>require(m.cardId===s.card?.id,'Brickan har redan bytts.');
 if(type==='team'){require(host&&s.phase==='lobby'&&s.settings.mode==='team');const target=person(s,m.player);require(target&&Number.isInteger(m.team)&&m.team>=0&&m.team<s.settings.teams);target.team=m.team}
 else if(type==='shuffle'){require(host&&s.phase==='lobby'&&s.settings.mode==='team');shuffle(s.players).forEach((q,i)=>q.team=i%s.settings.teams)}
 else if(type==='start'){require(host&&s.phase==='lobby');require(s.players.length>=2,'Minst två spelare behövs.');
  if(s.settings.mode==='team'){const groups=Array.from({length:s.settings.teams},(_,i)=>s.players.filter(q=>q.team===i));require(groups.every(g=>g.length>=2),'Varje lag måste ha minst två spelare.');s.order=Array.from({length:Math.max(...groups.map(g=>g.length))},(_,j)=>groups.map(g=>g[j%g.length].id)).flat();s.scores=Object.fromEntries(groups.map((_,i)=>[i,0]));}
  else {s.order=s.players.map(q=>q.id);s.scores=Object.fromEntries(s.order.map(id=>[id,0]));}
  const offset=Math.floor(rand()*(s.settings.mode==='team'?s.settings.teams:s.order.length));s.order=[...s.order.slice(offset),...s.order.slice(0,offset)];ready(s)
 }else if(type==='startTimer'){require(active&&s.phase==='ready');s.phase='play';s.deadline=s.settings.seconds?now+duration(s):null;draw(s)}
 else if(type==='buzz'){require(s.phase==='play'&&!!s.card&&!s.card.thief&&elig(s,p));card();require(!s.buzz&&!s.blocked.includes(p.id),'Någon hann före.');s.buzz=p.id}
 else if(type==='right'||type==='wrong'){require(active&&['play','last'].includes(s.phase)&&s.buzz);card();if(type==='right')consume(s,p,now,true);else{s.blocked.push(s.buzz);s.buzz=null;if(s.phase==='last')settle(s)}}
 else if(type==='lastAward'){require(active&&s.phase==='last'&&!s.buzz);card();const q=person(s,m.player);require(q&&elig(s,q));s.buzz=q.id;consume(s,p,now,true)}
 else if(type==='pass'){require(active&&s.phase==='play'&&s.card&&!s.card.thief&&s.passesLeft!==0);card();keepUndo(s,now);p.passes++;if(s.passesLeft>0)s.passesLeft--;s.passed.push({name:s.card.name,player:p.id});s.deck.push(s.card.name);draw(s)}
 else if(type==='nextWord'){require(active&&s.phase==='play'&&s.card?.thief);card();draw(s,false)}
 else if(type==='pause'){require(active&&s.phase==='play');s.remaining=s.deadline===null?0:Math.max(0,s.deadline-now);s.deadline=null;s.phase='paused'}
 else if(type==='resume'){require(active&&s.phase==='paused');s.phase='play';s.deadline=s.settings.seconds?now+s.remaining:null}
 else if(type==='undo'){require(active&&['play','paused'].includes(s.phase)&&s.undo);const u=s.undo;const version=s.version;Object.assign(s,u.state);s.version=version;s.undo=null;s.phase='paused';s.deadline=null;s.remaining=u.remaining;s.buzz=null;s.blocked=[];s.card.id=uid()}
 else if(type==='endTurn'){require(active&&['play','paused','last','exhausted'].includes(s.phase));if(s.card?.name)s.used.push(s.card.name);settle(s)}
 else if(type==='steal'){require(active&&s.phase==='steal');const k=side(s,p),victim=String(m.side);require(String(k)!==victim&&score(s,victim)>0&&s.saved[k]>0);s.scores[k]++;s.scores[victim]--;s.saved[k]--;p.stolen++;if(s.settings.mode==='individual')person(s,victim).lost++;if(!s.saved[k]||!Object.keys(s.scores).some(x=>x!==String(k)&&score(s,x)>0))s.phase='summary'}
 else if(type==='nextTurn'){require(active&&s.phase==='summary');s.turn++;const turnsPerRound=s.settings.mode==='team'?s.settings.teams:s.players.length;if(s.settings.rounds&&s.turn>=s.settings.rounds*turnsPerRound)finish(s);else ready(s)}
 else if(type==='finish'){require(host&&s.phase!=='lobby');finish(s)}
 else fail('Okänd åtgärd.');
 s.activity=now;s.version++;
}
export function view(s,p,code,now=Date.now()){
 const active=explaining(s),you=person(s,p.id);const role=active?.id===you.id?'explainer':'guesser';const roundSize=s.settings.mode==='team'?s.settings.teams:s.players.length;
 return {code,channel:s.channel,you:you.id,host:s.host===you.id,settings:s.settings,phase:s.phase,version:s.version,players:s.players.map(({token,...x})=>x),scores:s.scores,saved:s.saved,active:active?.id??null,role,round:Math.floor(s.turn/roundSize)+1,card:s.card?{id:s.card.id,thief:role==='explainer'&&!!s.card.thief,name:role==='explainer'?s.card.name:undefined}:null,buzz:s.buzz,canBuzz:s.phase==='play'&&!!s.card&&!s.card.thief&&!s.buzz&&!s.blocked.includes(you.id)&&active&&elig(s,you),eligible:active?s.players.filter(q=>elig(s,q)).map(q=>q.id):[],deadline:s.deadline,remaining:s.remaining,serverNow:now,passesLeft:s.passesLeft,canUndo:role==='explainer'&&!!s.undo};
}
