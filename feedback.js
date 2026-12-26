/* Shared, in-flow feedback. Never overlays a control or interrupts input. */
(()=>{
 const notices=new Map();
 let live;
 function announce(message){
  if(!live){live=document.createElement('div');live.className='bk-feedback-live';live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true');document.body.append(live)}
  if(live.textContent===message){live.textContent='';requestAnimationFrame(()=>{if(!live.textContent)live.textContent=message})}else live.textContent=message;
 }
 function clear(channel='action'){
  const old=notices.get(channel);if(!old)return;clearTimeout(old.timer);old.el.remove();notices.delete(channel);
 }
 function show(message,{anchor,kind='success',channel='action',timeout=5500,reveal=false}={}){
  if(!message){clear(channel);return}
  const target=typeof anchor==='string'?document.getElementById(anchor):anchor;
  if(!target?.isConnected)return;
  const old=notices.get(channel);
  if(old?.el.isConnected&&old.el.previousElementSibling===target&&old.message===message&&old.kind===kind){clearTimeout(old.timer);if(timeout>0)old.timer=setTimeout(()=>clear(channel),timeout);return}
  clear(channel);
  const el=document.createElement('div');el.className='bk-feedback';el.dataset.kind=kind;el.dataset.channel=channel;
  const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('fill','none');icon.setAttribute('stroke','currentColor');icon.setAttribute('stroke-width','1.8');icon.setAttribute('stroke-linecap','round');icon.setAttribute('stroke-linejoin','round');icon.setAttribute('aria-hidden','true');
  const path=document.createElementNS(icon.namespaceURI,'path');path.setAttribute('d',kind==='success'?'M5 12l4 4L19 6':kind==='error'?'M12 8v5m0 4h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18': 'M12 11v5m0-8h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18');icon.append(path);
  const text=document.createElement('span');text.textContent=message;el.append(icon,text);target.after(el);announce(message);
  const entry={el,message,kind,timer:null};notices.set(channel,entry);if(timeout>0)entry.timer=setTimeout(()=>clear(channel),timeout);
  if(reveal)requestAnimationFrame(()=>{if(!el.isConnected)return;const r=el.getBoundingClientRect();const v=window.visualViewport;const top=v?.offsetTop||0,bottom=top+(v?.height||innerHeight);if(r.bottom>bottom-12||r.top<top+12)el.scrollIntoView({block:'nearest',behavior:'instant'})});
 }
 window.BKFeedback={show,clear};
})();
