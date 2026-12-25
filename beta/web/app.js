const $=id=>document.getElementById(id);
const screen=$('screen'),status=$('status');
const endpoint=window.BK_ENDPOINT||'/api';
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
let state=null,token=null,offset=0,busy=false,polling=false,online=true,shown=-1,sessionGeneration=0;
const storage='bk_beta_session_v1';
try{document.body.dataset.theme=localStorage.getItem('mao_gds_appearance')==='dark'?'dark':localStorage.getItem('mao_gds_appearance')==='light'?'light':''}catch{}
const btn=(label,action,cl='',attrs='')=>'<button type="button" class="'+cl+'" data-action="'+action+'" '+attrs+'>'+esc(label)+'</button>';
const input=(id,label,placeholder='',type='text')=>'<label>'+label+'<input id="'+id+'" type="'+type+'" placeholder="'+placeholder+'" maxlength="40" autocapitalize="words"></label>';
const select=(id,label,options)=>'<label>'+label+'<select id="'+id+'">'+options.map(([v,t,selected])=>'<option value="'+v+'" '+(selected?'selected':'')+'>'+t+'</option>').join('')+'</select></label>';
const report=s=>status.textContent=s;
function home(){sessionGeneration++;state=null;shown=-1;screen.innerHTML='<h2>Hur vill ni spela?</h2>'+btn('En telefon','single','secondary')+btn('Skapa spel med flera telefoner','setup','brand')+btn('Anslut med spelkod','joinForm','secondary')+'<p class="hint">Testversion. Det vanliga spelet påverkas inte.</p>'}
function setup(){screen.innerHTML='<h2>Skapa session</h2>'+input('name','Ditt namn','Spelarens namn')+select('mode','Spelläge',[['individual','Individuellt',1],['team','Lagspel']])+'<div id="teamConfig" hidden>'+select('teams','Antal lag',Array.from({length:5},(_,i)=>[i+2,i+2]))+'</div><div class="grid">'+select('seconds','Tid per omgång',[[30,'30 sekunder'],[60,'1 minut'],[90,'1 min 30 sek'],[120,'2 minuter',1],[180,'3 minuter'],[300,'5 minuter'],[0,'Obegränsad']])+select('rounds','Antal rundor',[[1,'1 runda'],[3,'3 rundor'],[5,'5 rundor',1],[10,'10 rundor'],[0,'Oändligt']])+select('passes','Pass per omgång',[[-1,'Oändligt',1],[0,'Ingen'],[1,'1'],[3,'3']])+select('difficulty','Svårighetsgrad',[['mixed','Blandad',1],['easy','Lätt'],['medium','Medel']])+select('thieves','Tjuvbrickor',[['on','Aktiverade',1],['off','Avstängda']])+'</div>'+btn('Skapa spelkod','create','brand')+btn('Tillbaka','home','secondary');$('mode').onchange=()=>$('teamConfig').hidden=$('mode').value!=='team'}
function joinForm(){screen.innerHTML='<h2>Anslut till spelet</h2>'+input('name','Ditt namn','Spelarens namn')+'<label>Spelkod<input id="code" inputmode="numeric" autocomplete="off" maxlength="6" placeholder="000000"></label>'+btn('Anslut','join','brand')+btn('Tillbaka','home','secondary')}
function player(id){return state.players.find(x=>x.id===id)}
function sideName(id){return state.settings.mode==='team'?'Lag '+(Number(id)+1):player(id)?.name||''}
function leaderboard(){return '<div class="score"><h3>Poängställning</h3>'+Object.entries(state.scores).sort((a,b)=>b[1]-a[1]).map(([id,points])=>'<div class="row"><span>'+esc(sideName(id))+'</span><strong>'+points+' p</strong></div>').join('')+'</div>'}
function currentTime(){if(state?.deadline!==null&&state?.deadline!==undefined)return Math.max(0,state.deadline-(Date.now()+offset));return state?.remaining||0}
function clock(){const t=$('timer');if(!t||!state)return;const ms=currentTime(),sec=Math.ceil(ms/1000);let value=state.settings.seconds===0?'∞':String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');if(t.textContent!==value)t.textContent=value}
function render(){
 if(!state)return;
 if(shown===state.version){clock();return}shown=state.version;
 const s=state,active=player(s.active),mine=s.role==='explainer',isTeam=s.settings.mode==='team';
 let html='';
 if(s.phase==='lobby'){
  html='<h2>Spelsession</h2><p class="muted" style="text-align:center">Dela spelkoden</p><div class="code">'+s.code.slice(0,3)+' '+s.code.slice(3)+'</div><div class="stack">'+s.players.map(p=>'<div class="row"><strong>'+esc(p.name)+(p.id===s.you?' (du)':'')+'</strong>'+(isTeam?(s.host?'<select aria-label="Lag för '+esc(p.name)+'" data-player="'+p.id+'" style="max-width:135px">'+Array.from({length:s.settings.teams},(_,i)=>'<option value="'+i+'" '+(p.team===i?'selected':'')+'>Lag '+(i+1)+'</option>').join('')+'</select>':'<span>Lag '+(p.team+1)+'</span>'):'<span class="muted">'+(p.id===s.you?'Ansluten':'✓')+'</span>')+'</div>').join('')+'</div>'+(s.host?(isTeam?btn('Slumpa lag','shuffle','secondary'):'')+btn('Starta spelet','start','brand',s.players.length<2?'disabled':''):'<p class="hint">Väntar på att spelledaren startar.</p>')+btn('Lämna på den här telefonen','leave','secondary');
 }else if(s.phase==='finished'){
  html='<h2>Slutresultat</h2>'+leaderboard()+'<h3>Spelarstatistik</h3>'+s.players.map(p=>'<div class="row"><span>'+esc(p.name)+'</span><span>'+p.correct+' rätt · '+p.passes+' pass</span></div>').join('')+btn('Till startsidan','leave','brand');
 }else{
  html='<div class="row"><span class="muted">Runda '+s.round+(s.settings.rounds?' av '+s.settings.rounds:'')+'</span><span class="muted">'+(isTeam?esc(sideName(active?.team)):'')+'</span></div><h2 style="margin:0">'+esc(active?.name||'')+' '+(mine?'(du)':'')+' förklarar</h2><div id="timer" class="timer" aria-label="Tid kvar"></div>';
  if(s.phase==='ready'){html+=mine?btn('Starta tiden','startTimer','brand'):'<div class="answer">Väntar på att '+esc(active.name)+' startar.</div>'}
  else if(['play','paused','last','exhausted'].includes(s.phase)){
   if(mine){
    html+=s.card?.thief?'<div class="word">TJUV!</div>'+btn('Nästa ord','nextWord','brand',s.phase==='paused'?'disabled':''):s.card?.name?'<div class="word">'+esc(s.card.name)+'</div>':'<div class="word">Inga fler tillgängliga namn</div>';
    if(s.buzz){html+='<div class="answer"><span>Först att svara</span><strong>'+esc(player(s.buzz)?.name)+'</strong></div>'+btn('Rätt svar','right','brand',s.phase==='paused'?'disabled':'')+btn('Fel svar','wrong','secondary',s.phase==='paused'?'disabled':'')}
    else if(s.phase==='last'){html+='<p>Hann någon svara rätt innan tiden tog slut?</p>'+s.eligible.map(id=>btn(player(id).name,'lastAward','secondary','data-target="'+id+'"')).join('')+btn('Ingen gissade rätt','endTurn','secondary')}
    else if(s.phase==='play'&&!s.card?.thief){html+='<p class="hint">Väntar på svarsknappen.</p>'+btn('Passa'+(s.passesLeft>=0?' ('+s.passesLeft+')':''),'pass','brand',s.passesLeft===0?'disabled':'')}
    html+='<div class="grid">'+btn(s.phase==='paused'?'Fortsätt':'Pausa',s.phase==='paused'?'resume':'pause','secondary',['play','paused'].includes(s.phase)?'':'disabled')+btn('Ångra','undo','secondary',!s.canUndo||s.phase==='last'?'disabled':'')+'</div>'+btn('Avsluta omgång','endTurn','secondary');
   }else{
    const msg=s.phase==='paused'?'Pausad':s.phase==='last'?'Tiden är slut':s.buzz===s.you?'Din tur att svara!':s.buzz?player(s.buzz)?.name+' svarar':s.canBuzz?'Tryck när du vet svaret.':'Vänta på nästa kändis.';
    html+=btn(s.buzz===s.you?'DIN TUR':'SVARA','buzz','brand buzz',s.canBuzz?'':'disabled')+'<p class="muted" style="text-align:center">'+esc(msg)+'</p>'
   }
  }else if(s.phase==='steal'){html+='<h3>Tjuvbrickor</h3>'+(mine?'<p>Välj vem du vill stjäla en poäng från.</p>'+Object.entries(s.scores).filter(([id,v])=>id!==String(isTeam?active.team:active.id)&&v>0).map(([id,v])=>btn(sideName(id)+' · '+v+' p','steal','secondary','data-target="'+esc(id)+'"')).join(''):'<p>'+esc(active.name)+' väljer vem som får lämna ifrån sig poäng.</p>')}
  else if(s.phase==='summary'){html+='<h3>Omgången är slut</h3>'+(mine?btn('Nästa spelare','nextTurn','brand'):'<p>Väntar på nästa förklarare.</p>')}
  html+=leaderboard();if(s.host)html+=btn('Avsluta spelet','finish','danger');
 }
 screen.innerHTML=html;clock();
}
async function request(msg){
 const start=Date.now(),generation=sessionGeneration;
 const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(msg),cache:'no-store'});
 const out=await r.json();if(!r.ok||out.error)throw Error(out.error||'Anslutningen misslyckades.');
 if(generation!==sessionGeneration)return out;
 const next=out.state;
 if(out.token)token=out.token;
 if(!state||next.code!==state.code||next.version>=state.version){offset=next.serverNow-(start+Date.now())/2;state=next;render()}
 if(token)try{localStorage.setItem(storage,JSON.stringify({code:next.code,token}))}catch{}
 return out;
}
async function action(type,target){
 if(busy)return;busy=true;report('');try{
  if(type==='home'){home();return}if(type==='setup'){setup();return}if(type==='joinForm'){joinForm();return}
  if(type==='single'){location.href='../';return}
  if(type==='leave'){if(state?.phase!=='finished'&&!confirm('Lämna spelet på den här telefonen?'))return;localStorage.removeItem(storage);token=null;home();return}
  if(type==='create'||type==='join'){
   const name=$('name').value;
   if(type==='create'){await request({type,name,settings:{mode:$('mode').value,teams:Number($('teams').value),seconds:Number($('seconds').value),rounds:Number($('rounds').value),passes:Number($('passes').value),difficulty:$('difficulty').value,thieves:$('thieves').value==='on'}})}
   else {await request({type,name,code:$('code').value.trim()})}return;
  }
  if(type==='finish'&&!confirm('Avsluta hela spelet?'))return;
  if(type==='buzz'){screen.querySelector('[data-action=buzz]').disabled=true}
  await request({type,code:state.code,token,cardId:state.card?.id,player:type==='lastAward'?target:undefined,side:type==='steal'?target:undefined});
 }catch(e){report(e.message);shown=-1;if(state)render()}finally{busy=false}
}
screen.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(b&&!b.disabled)action(b.dataset.action,b.dataset.target)});
screen.addEventListener('change',async e=>{if(!e.target.dataset.player||busy)return;busy=true;try{await request({type:'team',code:state.code,token,player:e.target.dataset.player,team:Number(e.target.value)})}catch(err){report(err.message);shown=-1;render()}finally{busy=false}});
async function sync(){
 if(!state||!token||busy||polling||state.phase==='finished')return;
 polling=true;try{await request({type:'sync',code:state.code,token});if(!online){report('Ansluten igen.');online=true}}catch(e){online=false;report('Anslutningen avbröts. Försöker återansluta…')}finally{polling=false}
}
setInterval(sync,500);setInterval(clock,100);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
home();
try{const saved=JSON.parse(localStorage.getItem(storage));if(saved?.token){token=saved.token;request({type:'sync',...saved}).catch(()=>{token=null;localStorage.removeItem(storage);home()})}}catch{}
