import {create,roomCode,join,authenticate,tick,command,view} from './game.mjs';
// Storage contract: create(code,state) -> boolean, read(code) -> state,
// compare(code,oldVersion,state) -> boolean. A mutation is committed only once.
export async function api(store,msg,bank,now=Date.now()){
 if(!msg||typeof msg!=='object')throw Error('Ogiltig förfrågan.');
 if(msg.type==='create'){
  const selection=msg.settings?.difficulty||'mixed';
  const extra=Array.isArray(msg.custom)?msg.custom.filter(x=>typeof x==='string').slice(0,100):[];
  const names=bank.filter(x=>selection==='mixed'||x[1]===selection).map(x=>x[0]).concat(extra);
  for(let i=0;i<8;i++){
   const code=roomCode(),s=create(msg.name,msg.settings||{},names,now);
   if(await store.create(code,s))return {token:s.players[0].token,state:view(s,s.players[0],code,now)};
  }
  throw Error('Kunde inte skapa en spelkod. Försök igen.');
 }
 const code=String(msg.code??'');
 if(!/^\d{6}$/.test(code))throw Error('Ange en sexsiffrig spelkod.');
 for(let i=0;i<12;i++){
  const s=await store.read(code);
  if(!s||s.expires<=now)throw Error('Spelsessionen finns inte längre.');
  const old=s.version;
  let p=authenticate(s,msg.token);
  if(msg.type==='join'){p=join(s,msg.name,now)}
  else{
   if(!p)throw Error('Anslut igen.');
   if(msg.type==='sync')tick(s,now);
   else command(s,msg.token,msg,now);
   p=authenticate(s,msg.token);
  }
  if(s.version===old||await store.compare(code,old,s)){
   return {state:view(s,p,code,now),...(msg.type==='join'?{token:p.token}:{})};
  }
 }
 throw Error('För många samtidiga tryck. Försök igen.');
}
