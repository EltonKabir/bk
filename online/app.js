import {drawQR} from './qr.js?v=53';
const $=id=>document.getElementById(id);
const screen=$('screen'),status=$('status');
const endpoint=window.BK_ENDPOINT||'/api';
const params=new URLSearchParams(location.search),explicitJoin=params.get('join')==='1';
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
let state=null,token=null,offset=0,busy=false,polling=false,online=true,shown=-1,sessionGeneration=0,view='home',pollTimer=null,clockTimer=null,feedbackTimer=null,feedbackSeen=null,feedbackUntil=0;
const storage='bk_session_v1';
let storedSession=null;
function persistSession(code,sessionToken){const value=JSON.stringify({code,token:sessionToken});if(value===storedSession)return;try{localStorage.setItem(storage,value);storedSession=value}catch{}}
function forgetSession(){storedSession=null;try{localStorage.removeItem(storage)}catch{}}
let wakeLock=null,wakePending=false;
async function syncWake(){if(!state||!['ready','play','paused','last','steal','summary'].includes(state.phase)||document.hidden){if(wakeLock){try{await wakeLock.release()}catch{}wakeLock=null}return}if(!navigator.wakeLock||wakeLock||wakePending)return;wakePending=true;try{wakeLock=await navigator.wakeLock.request('screen');wakeLock.addEventListener('release',()=>{wakeLock=null})}catch{}finally{wakePending=false}}
let socket=null,socketChannel=null,socketReady=false,heartbeat=null,reconnect=null,ref=1,signalPending=false,lastPoll=0,signalTimer=null;
function closeSocket(){
 clearTimeout(reconnect);clearInterval(heartbeat);clearTimeout(signalTimer);socketReady=false;socketChannel=null;
 if(socket){socket.onclose=null;socket.close();socket=null}
}
function connectLive(){
 if(!window.BK_REALTIME_URL||!state?.channel||state.phase==='closed'){closeSocket();return}
 if(socketChannel===state.channel&&socket)return;
 closeSocket();socketChannel=state.channel;
 const ws=new WebSocket(window.BK_REALTIME_URL);socket=ws;const topic='realtime:'+state.channel;
 const send=(event,payload,top=topic,join_ref='1')=>{if(ws.readyState===1)ws.send(JSON.stringify({topic:top,event,payload,ref:String(ref++),join_ref}))};
 const reconnectLater=()=>{if(socket!==ws)return;clearInterval(heartbeat);socket=null;socketReady=false;reconnect=setTimeout(connectLive,1500)};
 ws.onopen=()=>{ref=1;send('phx_join',{config:{broadcast:{ack:false,self:false},presence:{enabled:false},postgres_changes:[],private:false}});heartbeat=setInterval(()=>send('heartbeat',{},'phoenix',null),25000)};
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}if(m.topic!==topic)return;
  if(m.event==='phx_reply'&&m.ref==='1'){socketReady=m.payload.status==='ok';if(!socketReady)ws.close();else requestSignal()}
  if(m.event==='broadcast'&&m.payload?.event==='changed'){const revision=Number(m.payload?.payload?.revision);if(!Number.isFinite(revision)||revision>state?.version)requestSignal()}
  if(m.event==='phx_error'||m.event==='phx_close')ws.close();
 };
 ws.onerror=()=>ws.close();ws.onclose=reconnectLater;
}
function requestSignal(){signalPending=true;clearTimeout(signalTimer);signalTimer=setTimeout(()=>sync(true),Math.max(0,75-(Date.now()-lastPoll)))}

function setView(next){if(view!==next){BKFeedback.clear();if(next!=='session')connectionNotice('')}view=next;if(screen.dataset.view!==next)screen.dataset.view=next;const back=$('navBack'),hidden=next==='session';if(back.hidden!==hidden)back.hidden=hidden;}
$('navBack').addEventListener('click',()=>{if(busy)return;if(view==='home'||(view==='join'&&explicitJoin)){location.href='../';return}home();report('')});
function schedulePoll(delay){clearTimeout(pollTimer);if(!state||!token||state.phase==='closed')return;pollTimer=setTimeout(()=>sync(),delay??(state.phase==='finished'?4500:socketReady?3500:750))}
function scheduleClock(){clearTimeout(clockTimer);clock();if(!state||state.phase!=='play'||state.settings.seconds===0||!state.deadline)return;const ms=currentTime();if(ms<=0){if(!busy&&!polling)sync(true);return}clockTimer=setTimeout(scheduleClock,Math.min(1000,(ms-1)%1000+12))}

function invitationURL(code){const url=new URL('./',location.href);url.searchParams.set('code',code);return url.href}
// Icons are presentation only: stable action keys, button text and event routing are unchanged.
const actionIcons={setup:'plus',rules:'help',join:'join',resetSettings:'undo',resetAll:'undo',qr:'qr',share:'share',start:'play',trial:'trial',endTrial:'stop',startTimer:'play',startHome:'home',rematch:'restart',shuffle:'shuffle',remove:'trash',closeSession:'stop',leave:'leave',skipTurn:'next',nextWord:'next',right:'check',wrong:'cross',pass:'pass',resume:'play',pause:'pause',undo:'undo',nextTurn:'next',endTurn:'stop',finish:'stop'};
const btn=(label,action,cl='',attrs='')=>{const glyph=action==='mode'?(attrs.includes('data-target="team"')?'team':'person'):action==='leave'&&label==='Till startsidan'?'home':actionIcons[action];return '<button type="button" class="'+cl+'" data-action="'+action+'" '+(glyph?'data-icon="'+glyph+'" ':'')+attrs+'>'+esc(label)+'</button>'};
const icon=(name)=>'<span class="bk-icon" data-icon="'+name+'" aria-hidden="true"></span>';
const input=(id,label,placeholder='',type='text')=>'<label>'+label+'<input id="'+id+'" type="'+type+'" placeholder="'+placeholder+'" maxlength="40" autocapitalize="words" required aria-describedby="nameError"><span id="nameError" class="field-error" role="alert" hidden></span></label>';
const select=(id,label,options)=>'<label>'+label+'<select id="'+id+'">'+options.map(([v,t,selected])=>'<option value="'+v+'" '+(selected?'selected':'')+'>'+t+'</option>').join('')+'</select></label>';
const report=(message,kind='error',anchor=status)=>{if(!message){BKFeedback.clear();return}BKFeedback.show(message,{anchor,kind,timeout:kind==='error'?0:5500,reveal:view==='setup'||view==='join'})};
const connectionNotice=(message,kind='warning')=>{if(!message){BKFeedback.clear('connection');return}BKFeedback.show(message,{anchor:'connectionStatus',channel:'connection',kind,timeout:kind==='success'?5500:0})};
const setupFeedback=(message,anchor)=>BKFeedback.show(message,{anchor,reveal:true});
function home(){renderedGame=-1;delete screen.dataset.phase;closeSocket();clearTimeout(pollTimer);clearTimeout(clockTimer);clearTimeout(feedbackTimer);feedbackSeen=null;feedbackUntil=0;connectionNotice('');sessionGeneration++;state=null;syncWake();shown=-1;setView('home');screen.innerHTML='<h2>Flera telefoner</h2>'+btn('Skapa spel','setup','brand')+'<p class="hint">Varje deltagare använder sin telefon och ansluter med samma spelkod. Internet krävs.</p>'+btn('Så fungerar spelet','rules','text-button')}
const settingDefaults=['seconds','rounds','passes','difficulty','thieves'];
const allDefaults=['mode','teams',...settingDefaults];
const customRules={seconds:{id:'customMinutes',label:'Minuter (1–10)',min:1,max:10,step:'any',initial:2},rounds:{id:'customRounds',label:'Rundor (1–100)',min:1,max:100,step:1,initial:5},passes:{id:'customPasses',label:'Antal pass (0–100)',min:0,max:100,step:1,initial:5}};
function ruleSelect(id,label,options){const f=customRules[id];return '<div class="rule-field">'+select(id,label,options.concat([['custom',id==='seconds'?'Egen tid…':'Eget antal…']]))+'<label id="'+f.id+'Field" hidden>'+f.label+'<input id="'+f.id+'" type="number" inputmode="'+(f.step==='any'?'decimal':'numeric')+'" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" value="'+f.initial+'" aria-describedby="'+f.id+'Error"><span id="'+f.id+'Error" class="field-error" role="alert" hidden></span></label></div>';}
function readRule(id){const value=$(id).value;if(value!=='custom')return Number(value);const f=customRules[id],raw=$(f.id).value,n=raw===''?NaN:Number(raw);if(!Number.isFinite(n)||n<f.min||n>f.max||(f.step!== 'any'&&!Number.isInteger(n)))return NaN;return id==='seconds'?Math.round(n*60):n;}
function ruleError(id,message=''){const f=customRules[id];$(f.id).toggleAttribute('aria-invalid',!!message);$(f.id+'Error').textContent=message;$(f.id+'Error').hidden=!message;}
function validateRules(){for(const id of Object.keys(customRules)){if(!Number.isFinite(readRule(id))){const f=customRules[id];$('onlineSettings').open=true;ruleError(id,id==='seconds'?'Ange en tid mellan 1 och 10 minuter.':id==='rounds'?'Ange ett helt antal rundor mellan 1 och 100.':'Ange ett helt antal pass mellan 0 och 100.');$(f.id).focus();return false}}return true;}
function updateMode(){
 const team=$('mode').value==='team';
 $('teamConfig').hidden=!team;
 for(const b of screen.querySelectorAll('[data-action="mode"]')){
  const selected=b.dataset.target===$('mode').value;
  b.setAttribute('aria-pressed',String(selected));b.classList.toggle('brand',selected);b.classList.toggle('secondary',!selected);
 }
}
function settingsSummary(){
 for(const [id,f] of Object.entries(customRules)){const hidden=$(id).value!=='custom';$(f.id+'Field').hidden=hidden;if(hidden)ruleError(id);}
 const time=readRule('seconds'),rounds=readRule('rounds'),passes=readRule('passes');const number=n=>n.toLocaleString('sv-SE',{maximumFractionDigits:2});
 const t=time===0?'Obegränsad tid':time===30?'30 sekunder':time===90?'1 min 30 sek':Number.isFinite(time)?number(time/60)+(time===60?' minut':' minuter'):'Egen tid';
 const r=rounds===0?'Oändliga rundor':Number.isFinite(rounds)?number(rounds)+(rounds===1?' runda':' rundor'):'Eget antal rundor';
 const p=passes===-1?'Oändliga pass':passes===0?'Inga pass':Number.isFinite(passes)?number(passes)+' pass':'Eget antal pass';$('onlineSettingsSummary').textContent=[t,r,p].join(' · ');
}
function setup(){
 sessionGeneration++;setView('setup');
 screen.innerHTML='<h2>Skapa spel</h2><div class="stack setup-identity"><h3>Spelläge</h3><div class="grid mode-switch" role="group" aria-label="Spelläge">'+btn('Individuellt','mode','brand','data-target="individual" aria-pressed="true"')+btn('Lagspel','mode','secondary','data-target="team" aria-pressed="false"')+'</div><select id="mode" hidden><option value="individual" selected>Individuellt</option><option value="team">Lagspel</option></select>'+input('name','Ditt namn','Spelarens namn')+'<div id="teamConfig" hidden>'+select('teams','Antal lag',Array.from({length:5},(_,i)=>[i+2,i+2]))+'</div></div><details id="onlineSettings"><summary><span><strong class="bk-icon-title"><span class="bk-icon" data-icon="settings" aria-hidden="true"></span>Spelinställningar</strong><small id="onlineSettingsSummary"></small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg></summary><div class="grid settings-grid">'+ruleSelect('seconds','Tid per omgång',[[30,'30 sekunder'],[60,'1 minut'],[90,'1 min 30 sek'],[120,'2 minuter',1],[180,'3 minuter'],[240,'4 minuter'],[300,'5 minuter'],[0,'Obegränsad tid']])+ruleSelect('rounds','Antal rundor',[[1,'1 runda'],[2,'2 rundor'],[3,'3 rundor'],[5,'5 rundor',1],[10,'10 rundor'],[0,'Oändligt']])+ruleSelect('passes','Pass per omgång',[[0,'Ingen'],[1,'1 pass'],[3,'3 pass'],[-1,'Oändligt',1]])+select('difficulty','Svårighetsgrad',[['mixed','Blandad',1],['easy','Lätt'],['medium','Medel'],['hard','Utmanande']])+select('thieves','Tjuvbrickor',[['on','Aktiverade',1],['off','Avstängda']])+'<div class="reset-field">'+btn('Återställ','resetSettings','secondary reset-settings','aria-label="Återställ spelregler till standardvärden"')+'</div></div></details>'+btn('Skapa spelkod','create','brand')+btn('Så fungerar spelet','rules','text-button')+btn('Återställ allt','resetAll','danger');
 for(const id of settingDefaults)$(id).addEventListener('change',settingsSummary);for(const [id,f] of Object.entries(customRules))$(f.id).addEventListener('input',()=>{ruleError(id);settingsSummary()});
 $('mode').addEventListener('change',updateMode);updateMode();settingsSummary();
}
function resetSettings(all=false){
 if(view!=='setup')return;
 for(const id of all?allDefaults:settingDefaults){
  const field=$(id);const index=Array.from(field.options).findIndex(option=>option.defaultSelected);
  field.selectedIndex=index<0?0:index;
 }
 for(const [id,f] of Object.entries(customRules)){$(f.id).value=String(f.initial);ruleError(id)}
 if(all){$('name').value='';$('name').removeAttribute('aria-invalid');$('nameError').hidden=true;$('onlineSettings').open=false}
 updateMode();settingsSummary();
 setupFeedback(all?'Alla inställningar har återställts.':'Spelreglerna har återställts till standardvärden.',all?screen.querySelector('[data-action=resetAll]'):$('onlineSettings').querySelector('.settings-grid'));
}
function joinForm(code=''){sessionGeneration++;setView('join');screen.innerHTML='<h2>Anslut till spelet</h2>'+input('name','Ditt namn','Spelarens namn')+'<label>Spelkod<input id="code" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="000000" required aria-describedby="codeError"><span id="codeError" class="field-error" role="alert" hidden></span></label>'+btn('Anslut','join','brand')+btn('Så fungerar spelet','rules','text-button');$('code').value=/^\d{6}$/.test(code)?code:''}
const isGone=p=>p?.removed===true;
const isOnline=p=>p?.connected!==false&&!isGone(p);
function presenceLabel(p){return '<span class="presence '+(isOnline(p)?'connected':isGone(p)?'left':'offline')+'">'+(isOnline(p)?'Ansluten':isGone(p)?'Lämnat':'Frånkopplad')+'</span>'}
function presenceList(s,collapsible=true){
 const rows=s.players.map(p=>'<div class="presence-row"><div class="presence-name"><strong class="bk-icon-title"><span class="bk-icon" data-icon="avatar" aria-hidden="true"></span><span>'+esc(p.name)+(p.id===s.you?' (du)':'')+'</span></strong>'+(p.id===s.hostId?'<span class="muted">Spelledare</span>':'')+'</div>'+presenceLabel(p)+(s.host&&p.id!==s.you&&!isGone(p)?btn('Ta bort','remove','danger small','data-target="'+p.id+'" aria-label="Ta bort '+esc(p.name)+'"'):'')+'</div>').join('');
 const count=s.players.filter(isOnline).length,total=s.players.filter(p=>!isGone(p)).length;
 return collapsible?'<details id="presence"><summary>Spelare · '+count+'/'+total+' anslutna</summary><div class="presence-list">'+rows+'</div></details>':'<div class="presence-list">'+rows+'</div>';
}
function player(id){return state.players.find(x=>x.id===id)}
function sideName(id){return state.settings.mode==='team'?'Lag '+(Number(id)+1):player(id)?.name||''}
function leaderboard(){return '<div class="score"><h3 class="bk-icon-heading"><span class="bk-icon" data-icon="chart" aria-hidden="true"></span>Poängställning</h3>'+Object.entries(state.scores).sort((a,b)=>state.settings.mode==='individual'?(Number(isGone(player(a[0])))-Number(isGone(player(b[0])))||b[1]-a[1]):b[1]-a[1]).map(([id,points])=>'<div class="row"><span>'+esc(sideName(id))+(state.settings.mode==='individual'&&isGone(player(id))?' <span class="muted">(lämnat)</span>':'')+'</span><strong>'+points+' p</strong></div>').join('')+'</div>'}
function currentTime(){if(state?.deadline!==null&&state?.deadline!==undefined)return Math.max(0,state.deadline-(Date.now()+offset));return state?.remaining||0}
function clock(){const t=$('timer');if(!t||!state)return;const ms=currentTime(),sec=Math.ceil(ms/1000);let value=state.settings.seconds===0?'∞':String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');if(t.textContent!==value)t.textContent=value;t.classList.toggle('urgent',state.phase==='play'&&state.settings.seconds!==0&&sec<=10)}
function feedbackMarkup(fallback=''){
 return '<p id="personalFeedback" class="answer-feedback muted" role="status" aria-live="polite" data-fallback="'+esc(fallback)+'">'+esc(fallback)+'</p>'
}
function updateFeedback(){
 clearTimeout(feedbackTimer);const el=$('personalFeedback');if(!el||!state)return;
 const f=state.feedback;if(f&&f.id!==feedbackSeen){feedbackSeen=f.id;feedbackUntil=performance.now()+4000;}const remaining=f?feedbackUntil-performance.now():0;
 if(remaining>0){
  el.className='answer-feedback '+(f.correct?'correct':'wrong');el.dataset.icon=f.correct?'check':'cross';
  const value=f.correct?(state.settings.mode==='team'?'Rätt! +1 poäng till laget':'Rätt! +1 poäng'):'Fel svar';if(el.textContent!==value)el.textContent=value;
  el.hidden=false;feedbackTimer=setTimeout(updateFeedback,remaining+20);
 }else{
  el.className='answer-feedback muted';delete el.dataset.icon;if(el.textContent!==el.dataset.fallback)el.textContent=el.dataset.fallback;el.hidden=!el.dataset.fallback;
 }
}

let renderedGame=-1,renderedMarkup=null;
const renderedHTML=new WeakMap();
function patchScreen(html,game,force=false){
 if(!force&&!busy&&renderedGame===game&&view==='session'&&renderedMarkup===html)return;
 const t=document.createElement('template');t.innerHTML=html;
 // Match stable controls by ID/action. Never replace an unrelated action in-place.
 const key=e=>e.id?'#'+e.id:e.dataset.action?'action:'+e.dataset.action+':'+(e.dataset.target||'')+(e.dataset.action==='endTurn'?':'+e.textContent:''):e.dataset.player?'player:'+e.dataset.player:e.tagName+':'+e.className;
 function patch(parent,incoming){
  const old=[...parent.children],used=new Set();
  for(let i=0;i<incoming.length;i++){
   const next=incoming[i],wanted=next.outerHTML,k=key(next);
   let el=old.find(x=>!used.has(x)&&key(x)===k);
   if(el){
    used.add(el);
    if(renderedHTML.get(el)!==wanted){
     if(el.id==='timer'){/* clock owns timer text */}
     else if(el.id==='personalFeedback'){el.dataset.fallback=next.dataset.fallback}
     else if(el.tagName==='BUTTON'){
      if(el.textContent!==next.textContent)el.textContent=next.textContent;
      for(const a of [...el.attributes])if(!next.hasAttribute(a.name)&&a.name!=='aria-busy')el.removeAttribute(a.name);
      for(const a of next.attributes)if(el.getAttribute(a.name)!==a.value)el.setAttribute(a.name,a.value);
     }else if(['play-main','play-side','turn-header','turn-title','grid answer-actions','grid','stack','presence-list','grid invite-actions','stack lobby-roster','lobby-actions','session-actions'].includes(el.className)||['presence','sessionTools','scoreDisclosure'].includes(el.id)){patch(el,[...next.children])}
     else{el.replaceWith(next);el=next}
    }
    if(el.tagName==='BUTTON'&&el.disabled!==next.disabled)el.disabled=next.disabled;
   }else el=next;
   renderedHTML.set(el,wanted);
   if(parent.children[i]!==el)parent.insertBefore(el,parent.children[i]||null);
  }
  while(parent.children.length>incoming.length)parent.lastElementChild.remove();
 }
 if(renderedGame!==game||view!=='session'){screen.replaceChildren();renderedGame=game}
 patch(screen,[...t.content.children]);renderedMarkup=html;
}

function render(){
 if(!state)return;
 const oldView=view,force=shown===-1;setView('session');if(oldView!=='session')renderedGame=-1;const signature=JSON.stringify({...state,version:0,serverNow:0});if(shown===signature){clock();return}shown=signature;
 const s=state;if(s.phase!=='lobby'&&$('qrDialog').open)$('qrDialog').close();
 const active=player(s.active),mine=s.role==='explainer',isTeam=s.settings.mode==='team';
 const roster=s.players.filter(p=>!isGone(p)),canStart=roster.length>=2&&roster.every(isOnline)&&(!isTeam||Array.from({length:s.settings.teams},(_,i)=>roster.filter(p=>p.team===i).length).every(n=>n>=2));
 let html='';
 if(s.phase==='lobby'){
  html='<h2>Spelsession</h2><div class="code-panel"><span class="muted">Spelkod</span><div class="code">'+s.code.slice(0,3)+' '+s.code.slice(3)+'</div></div><div class="grid invite-actions">'+btn('Visa QR-kod','qr','secondary')+btn('Dela','share','secondary','aria-label="Dela spelkod"')+'</div><h3 class="lobby-heading">Spelare <span class="caption">'+roster.filter(isOnline).length+' av '+roster.length+' anslutna</span></h3><div class="stack lobby-roster">'+roster.map(p=>'<div class="presence-row"><div class="presence-name"><strong class="bk-icon-title"><span class="bk-icon" data-icon="avatar" aria-hidden="true"></span><span>'+esc(p.name)+(p.id===s.you?' (du)':'')+'</span></strong>'+(p.id===s.hostId?'<span class="muted">Spelledare</span>':'')+presenceLabel(p)+'</div>'+(isTeam?(s.host?'<select aria-label="Lag för '+esc(p.name)+'" data-player="'+p.id+'" class="team-select">'+Array.from({length:s.settings.teams},(_,i)=>'<option value="'+i+'" '+(p.team===i?'selected':'')+'>Lag '+(i+1)+'</option>').join('')+'</select>':'<span>Lag '+(p.team+1)+'</span>'):'')+(s.host&&p.id!==s.you?btn('Ta bort','remove','danger small','data-target="'+p.id+'" aria-label="Ta bort '+esc(p.name)+'"'):'')+'</div>').join('')+'</div><div class="lobby-actions">'+(s.host?(isTeam?btn('Slumpa lag','shuffle','secondary'):'')+btn('Starta spelet','start','brand',canStart?'':'disabled')+btn('Testa en provrunda','trial','secondary',canStart?'':'disabled')+(isTeam&&!canStart&&roster.length>=2&&roster.every(isOnline)?'<p class="hint">Varje lag behöver minst två spelare.</p>':''):'<p class="hint">Väntar på att spelledaren startar.</p>')+'</div><details id="sessionTools" class="session-tools"><summary><span class="bk-icon" data-icon="more" aria-hidden="true"></span>Hantera session</summary><div class="session-actions">'+(s.host?btn('Avsluta spelsessionen','closeSession','danger'):'')+btn('Lämna på den här telefonen','leave','danger')+'</div></details>';
 }else if(s.phase==='closed'){
  html='<h2>Spelsessionen är avslutad</h2><p class="hint">Spelledaren har avslutat sessionen för alla deltagare.</p>'+btn('Till startsidan','startHome','brand');
 }else if(s.phase==='finished'){
  html='<h2 class="bk-icon-heading"><span class="bk-icon" data-icon="trophy" aria-hidden="true"></span>Slutresultat</h2>'+leaderboard()+'<h3 class="bk-icon-heading"><span class="bk-icon" data-icon="chart" aria-hidden="true"></span>Spelarstatistik</h3>'+s.players.map(p=>'<div class="row"><span>'+esc(p.name)+'</span><span>'+p.correct+' rätt · '+p.passes+' pass</span></div>').join('')+(s.host?btn('Spela igen med samma spelare','rematch','brand'):'<p class="hint">Spelledaren kan starta ett nytt spel med samma deltagare.</p>')+btn('Till startsidan','leave','secondary');
 }else{
  html='<div class="turn-header"><div class="turn-title"><div class="muted round-meta">'+(s.trial?'Provrunda':'Runda '+s.round+(s.settings.rounds?' av '+s.settings.rounds:''))+(isTeam?' · '+esc(sideName(active?.team)):'')+'</div><h2>'+esc(active?.name||'')+(mine?' (du)':'')+'</h2><span class="muted">Förklarar</span></div><div id="timer" class="timer" aria-label="Tid kvar"></div></div><div class="play-main">';
  if(active&&!isOnline(active)){
   html+='<div class="connection-note" role="status"><strong>'+esc(active.name)+' är frånkopplad</strong><span>Väntar på återanslutning.</span></div>';
   if(s.host)html+=btn('Hoppa över spelarens tur','skipTurn','secondary','data-target="'+active.id+'"');
  }else if(s.phase==='paused'&&s.pauseReason==='connection'){
   html+='<div class="connection-note" role="status"><strong>Förklararen är tillbaka</strong><span>Förklararen trycker på Fortsätt när alla är redo.</span></div>';
  }
  if(s.phase==='ready'){html+=mine?btn('Starta tiden','startTimer','brand start-card'):'<div class="answer">Väntar på att '+esc(active.name)+' startar.</div>'}
  else if(['play','paused','last','exhausted'].includes(s.phase)){
   if(mine){
    html+=s.card?.thief?'<div class="word thief-word"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8 9 3h6l2 5M3 9h18M5 10l1 7 3 2 3-3 3 3 3-2 1-7"/><path d="M8 13h1m6 0h1"/></svg><strong>TJUV!</strong><small>Du får stjäla 1 poäng efter omgången.</small></div>'+btn('Nästa ord','nextWord','brand',s.phase==='paused'?'disabled':''):s.card?.name?'<div class="word">'+esc(s.card.name)+'</div>':'<div class="word">Inga fler tillgängliga namn</div>';
    if(s.buzz){html+='<div class="answer"><span>Först att svara</span><strong>'+esc(player(s.buzz)?.name)+'</strong></div>'+'<div class="grid answer-actions">'+btn('Rätt svar','right','brand',s.phase==='paused'?'disabled':'')+btn('Fel svar','wrong','secondary',s.phase==='paused'?'disabled':'')+'</div>'}
    else if(s.phase==='last'){html+='<p>Hann någon svara rätt innan tiden tog slut?</p>'+s.eligible.map(id=>btn(player(id).name,'lastAward','secondary','data-target="'+id+'"')).join('')+btn('Ingen gissade rätt','endTurn','secondary')}
    else if(s.phase==='play'&&!s.card?.thief){html+='<p class="hint">Väntar på svarsknappen.</p>'+btn('Passa'+(s.passesLeft>=0?' ('+s.passesLeft+')':''),'pass','brand',s.passesLeft===0?'disabled':'')}
    html+='<div class="grid">'+btn(s.phase==='paused'?'Fortsätt':'Pausa',s.phase==='paused'?'resume':'pause',s.phase==='paused'?'brand':'secondary',['play','paused'].includes(s.phase)?'':'disabled')+btn('Ångra','undo','secondary',!s.canUndo||s.phase==='last'?'disabled':'')+'</div>'+'';
   }else{
    const msg=s.phase==='paused'?'Pausad':s.phase==='last'?'Tiden är slut':s.buzz===s.you?'Din tur att svara!':s.buzz?player(s.buzz)?.name+' svarar':s.canBuzz?'Tryck när du vet svaret.':'Vänta på nästa kändis.';
    html+=btn(s.buzz===s.you?'DIN TUR':'SVARA','buzz','brand buzz',s.canBuzz?'':'disabled')+feedbackMarkup(msg)
   }
  }else if(s.phase==='steal'){html+='<h3>Tjuvbrickor</h3>'+(mine?'<p>Välj vem du vill stjäla en poäng från.</p>'+Object.entries(s.scores).filter(([id,v])=>(s.stealTargets?s.stealTargets.includes(id):id!==String(isTeam?active.team:active.id)&&v>0)).map(([id,v])=>btn(sideName(id)+' · '+v+' p','steal','secondary','data-target="'+esc(id)+'"')).join(''):'<p>'+esc(active.name)+' väljer vem som får lämna ifrån sig poäng.</p>')}
  else if(s.phase==='summary'){html+='<h3>Omgången är slut</h3>'+((mine||s.host)?btn('Nästa spelare','nextTurn','brand'):'<p>Väntar på nästa förklarare.</p>')}
  if(s.host&&!mine&&s.phase==='steal'&&!s.trial)html+=btn('Nästa spelare','nextTurn','secondary');
  if((mine||s.host)&&['ready','play','paused','last','exhausted'].includes(s.phase)&&(!active||isOnline(active)||!s.host))html+=btn('Avsluta omgång','endTurn','secondary');
  if(s.feedback&&!html.includes('id="personalFeedback"'))html+=feedbackMarkup();
  html+='</div><div class="play-side"><details id="scoreDisclosure" class="score-disclosure"><summary><span class="bk-icon" data-icon="chart" aria-hidden="true"></span>Poängställning</summary>'+leaderboard()+'</details>'+presenceList(s);if(!s.host)html+=btn('Lämna spelet','leave','danger');if(s.host)html+=btn(s.trial?'Avsluta provrunda':'Avsluta spelet',s.trial?'endTrial':'finish','danger')+btn('Lämna spelet','leave','danger');html+='</div>';
 }
 const previousPhase=screen.dataset.phase;screen.dataset.phase=s.phase;patchScreen(html,s.gameId||0,force);if(s.phase==='summary'&&previousPhase!=='summary'&&$('scoreDisclosure'))$('scoreDisclosure').open=true;clock();updateFeedback();
}
function goHome(){forgetSession();token=null;closeSocket();clearTimeout(pollTimer);clearTimeout(clockTimer);state=null;sessionGeneration++;location.href='../'}
function clearSession(message=''){
 forgetSession();token=null;home();report(message);
}
async function request(msg){
 const start=Date.now(),generation=sessionGeneration;
 const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),9000);
 let r;
 try{r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(msg),cache:'no-store',signal:abort.signal})}
 finally{clearTimeout(timeout)}
 const out=await r.json();if(!r.ok||out.error){const message=out.error||'Anslutningen misslyckades.';if(msg.token&&['Du har tagits bort från spelet.','Spelsessionen finns inte längre.'].includes(message)&&generation===sessionGeneration){clearSession(message);throw Error(message)}throw Error(message)}
 if(generation!==sessionGeneration)return out;
 const next=out.state;
 if(out.token)token=out.token;
 if(!state||next.code!==state.code||next.version>=state.version){const promoted=state&&state.code===next.code&&!state.host&&next.host;offset=next.serverNow-(start+Date.now())/2;state=next;render();if(promoted)report('Du har tagit över som spelledare.','info');connectLive();syncWake();scheduleClock();schedulePoll()}
 if(next.phase==='closed')forgetSession();else if(token)persistSession(next.code,token);
 return out;
}
async function action(type,target,button){
 if(busy)return;busy=true;report('');const networkAction=!['home','setup','joinForm','share','qr','rules','resetSettings','resetAll','mode'].includes(type);if(networkAction&&button){button.setAttribute('aria-busy','true');button.classList.add('pending')}try{
  if(type==='mode'){if(view==='setup'){ $('mode').value=target;updateMode()}return}if(type==='resetSettings'){resetSettings();return}if(type==='resetAll'){if(view==='setup'&&await confirmAction('Återställ allt?','Ditt namn och alla inställningar för det nya spelet återställs. Det valda temat och eventuella andra sparade spel påverkas inte.','Återställ allt',true))resetSettings(true);return}if(type==='rules'){openOnlineRules(button);return}if(type==='home'){home();return}if(type==='setup'){setup();return}if(type==='joinForm'){joinForm();return}
  if(type==='qr'){if(state?.phase==='lobby')openQR(button);return}
  if(type==='share'){
   const url=invitationURL(state.code);
   const data={title:'Beskriv kändisen',text:'Anslut till spelet med kod '+state.code,url};
   if(navigator.share){try{await navigator.share(data)}catch(e){if(e.name!=='AbortError')throw e}}
   else if(navigator.clipboard){await navigator.clipboard.writeText(url);report('Spellänken har kopierats.','success')}
   else report('Spelkod: '+state.code,'info');return;
  }
  if(type==='retry'){const saved=JSON.parse(localStorage.getItem(storage));if(saved?.token)await request({type:'sync',...saved});return}
  
  if(type==='startHome'){goHome();return}
  if(type==='closeSession'&&!await confirmAction('Avsluta spelsessionen?','Alla deltagare lämnar sessionen. Det går inte att ångra.','Avsluta spelsessionen',true))return;
  if(type==='rematch'&&!await confirmAction('Spela igen?','Ett nytt spel startas med samma deltagare. Poängen nollställs.','Spela igen'))return;
  if(type==='leave'){
   if(state?.phase==='closed'){goHome();return}
   const transfer=state.host?' Du är spelledare. Om en annan ansluten spelare finns tar den över som spelledare.':'';
   const message='Du lämnar spelet på den här telefonen.'+(state.phase==='lobby'||state.trial?'':' Dina tidigare poäng finns kvar.')+transfer;
   if((state.phase!=='finished'||state.host)&&!await confirmAction('Lämna spelet?',message,'Lämna spelet',true))return;
   await request({type:'leave',code:state.code,token});goHome();return
  }
  if(type==='create'||type==='join'){
   const field=$('name'),name=field.value.trim().replace(/^\p{L}/u,c=>c.toLocaleUpperCase('sv-SE'));
   if(!name){field.setAttribute('aria-invalid','true');$('nameError').textContent='Ange ditt namn.';$('nameError').hidden=false;field.focus();return}
   field.removeAttribute('aria-invalid');$('nameError').hidden=true;
   if(type==='create'){if(!validateRules())return;await request({type,name,settings:{mode:$('mode').value,teams:Number($('teams').value),seconds:readRule('seconds'),rounds:readRule('rounds'),passes:readRule('passes'),difficulty:$('difficulty').value,thieves:$('thieves').value==='on'}})}
   else {const code=$('code');if(!/^\d{6}$/.test(code.value.trim())){showCodeError('Ange en sexsiffrig spelkod.');return}await request({type,name,code:code.value.trim()})}return;
  }
  if(type==='remove'&&!await confirmAction('Ta bort spelare?',(player(target)?.name||'Spelaren')+' tas bort från spelet. Tidigare poäng finns kvar.','Ta bort',true))return;
  if(type==='skipTurn'&&!await confirmAction('Hoppa över spelarens tur?','Den frånkopplade spelarens omgång avslutas.','Hoppa över'))return;
  if(type==='endTrial'&&!await confirmAction('Avsluta provrundan?','Alla återgår till spelsessionen. Inga poäng eller resultat från provrundan sparas.','Avsluta provrunda',true))return;
  if(type==='finish'&&!await confirmAction('Vill du avsluta hela spelet?','Spelet avslutas för alla deltagare och slutresultatet visas.','Ja, avsluta spelet',true))return;
  if(type==='endTurn'&&state.phase!=='last'&&!await confirmAction('Avsluta omgången?',state.trial?'Omgången avslutas. Inga provpoäng sparas till det riktiga spelet.':(player(state.active)?.name||'Spelarens')+' omgång avslutas. Redan utdelade poäng behålls.','Avsluta omgång'))return;
  if(type==='nextTurn'&&state.phase==='steal'&&!await confirmAction('Gå vidare?','Oanvända tjuvbrickor sparas.','Nästa spelare'))return;
  if(type==='buzz'){screen.querySelector('[data-action=buzz]').disabled=true}
  const removedName=type==='remove'?player(target)?.name:null;await request({type,code:state.code,token,cardId:state.card?.id,turnId:state.turnId,gameId:state.gameId||0,player:['lastAward','remove','skipTurn'].includes(type)?target:undefined,side:type==='steal'?target:undefined});if(type==='remove')report((removedName||'Spelaren')+' har tagits bort.','success');if(type==='shuffle')report('Lagen har slumpats.','success');
 }catch(e){if(type==='join'&&view==='join'&&/spelkod|spelsessionen finns inte/i.test(e.message))showCodeError(e.message);else if((type==='join'||type==='create')&&/ange ditt namn|välj ett ledigt namn/i.test(e.message))showNameError(e.message);else report(e.message,'error',view==='setup'||view==='join'?button||status:status);shown=-1;if(state)render()}finally{busy=false;if(button){button.removeAttribute('aria-busy');button.classList.remove('pending')}if(signalPending)requestSignal();schedulePoll();scheduleClock()}
}
screen.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(b&&!b.disabled)action(b.dataset.action,b.dataset.target,b)});
function showNameError(message){const field=$('name');field.setAttribute('aria-invalid','true');$('nameError').textContent=message;$('nameError').hidden=false;field.focus()}
function showCodeError(message){const code=$('code'),error=$('codeError');if(!code||!error)return;code.setAttribute('aria-invalid','true');error.textContent=message;error.hidden=false;code.focus()}
screen.addEventListener('input',e=>{if(e.target.id==='code'){e.target.value=e.target.value.replace(/[^0-9]/g,'').slice(0,6);e.target.removeAttribute('aria-invalid');$('codeError').hidden=true;}if(e.target.id==='name'&&e.target.value.trim()){e.target.removeAttribute('aria-invalid');$('nameError').hidden=true}});
screen.addEventListener('keydown',e=>{if(e.key==='Enter'&&['name','code'].includes(e.target.id)&&['setup','join'].includes(view)){e.preventDefault();const button=screen.querySelector('[data-action="'+(view==='join'?'join':'create')+'"]');button?.click()}});
screen.addEventListener('change',async e=>{if(!e.target.dataset.player||busy)return;busy=true;try{await request({type:'team',code:state.code,token,player:e.target.dataset.player,team:Number(e.target.value)})}catch(err){report(err.message);shown=-1;render()}finally{busy=false;if(signalPending)requestSignal();schedulePoll()}});
async function sync(force=false){
 if(!state||!token||state.phase==='closed')return;
 if(busy||polling){if(force)signalPending=true;schedulePoll(250);return;}
 const t=Date.now();if(!force&&!signalPending&&t-lastPoll<(socketReady?3500:750)&&!(state.deadline&&currentTime()<=0)){schedulePoll();return}
 signalPending=false;lastPoll=t;polling=true;
 try{await request({type:'sync',code:state.code,token});if(!online){connectionNotice('Ansluten igen.','success');online=true}}
 catch(e){if(online&&state)connectionNotice('Anslutningen avbröts. Försöker återansluta…');online=false}
 finally{polling=false;if(signalPending)requestSignal();schedulePoll()}
}
window.addEventListener('online',()=>sync(true));window.addEventListener('offline',()=>{online=false;if(state)connectionNotice('Ingen internetanslutning. Försöker återansluta…')});
document.addEventListener('visibilitychange',()=>{syncWake();if(!document.hidden)sync(true)});
home();
const joinCode=params.get('code');if(explicitJoin||/^\d{6}$/.test(joinCode||''))joinForm(joinCode||'');
try{const saved=JSON.parse(localStorage.getItem(storage));if(!explicitJoin&&saved?.token&&(!joinCode||saved.code===joinCode)){token=saved.token;const generation=sessionGeneration;request({type:'sync',...saved}).catch(e=>{if(generation!==sessionGeneration)return;report(e.message);if(token)screen.insertAdjacentHTML('beforeend',btn('Återanslut till sparat spel','retry','secondary'))})}}catch{}

function openOnlineRules(trigger){
 const dialog=$('rulesDialog'),body=$('onlineRulesBody');
 body.innerHTML=window.BK_RULES('online');
 dialog.showModal();body.scrollTop=0;$('onlineRulesHeading').focus({preventScroll:true});
 dialog.addEventListener('close',()=>{if(trigger?.isConnected)trigger.focus({preventScroll:true})},{once:true});
}
$('onlineRulesClose').addEventListener('click',()=>$('rulesDialog').close());

function confirmAction(title,message,label,danger=false){
 return new Promise(resolve=>{
  const dialog=$('confirmDialog'),trigger=document.activeElement,ok=$('confirmAction');
  $('confirmHeading').textContent=title;$('confirmMessage').textContent=message;
  ok.textContent=label;ok.className=danger?'danger':'brand';
  dialog.returnValue='cancel';
  dialog.addEventListener('close',()=>{if(trigger?.isConnected)trigger.focus({preventScroll:true});resolve(dialog.returnValue==='confirm')},{once:true});
  dialog.showModal();
  $('confirmHeading').focus({preventScroll:true});
 });
}

function openQR(trigger){
 const dialog=$('qrDialog');
 if(dialog.open)return;
 const code=state.code;
 drawQR($('qrCanvas'),invitationURL(code));
 $('qrCodeText').textContent=code.slice(0,3)+' '+code.slice(3);
 dialog.addEventListener('close',()=>{
   const button=trigger?.isConnected?trigger:screen.querySelector('[data-action="qr"]');
   button?.focus({preventScroll:true});
 },{once:true});
 dialog.showModal();
 $('qrHeading').focus({preventScroll:true});
}
$('qrClose').addEventListener('click',()=>$('qrDialog').close());
