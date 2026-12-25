(()=> {
  const key='mao_gds_appearance',system=matchMedia('(prefers-color-scheme: dark)');
  const valid=v=>['system','light','dark'].includes(v)?v:'system';
  let preference='system';
  try{preference=valid(localStorage.getItem(key))}catch{}
  const effective=()=>preference==='system'?(system.matches?'dark':'light'):preference;
  function apply(){
    const t=effective(),root=document.documentElement;
    root.dataset.theme=t;root.setAttribute('gds-theme',t);
    const gds=document.getElementById('appTheme');if(gds&&gds.getAttribute('color-scheme')!==t)gds.setAttribute('color-scheme',t);
    const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=t==='dark'?'#0a0b0b':'#f4f5f5';
    const b=document.getElementById('themeToggle');
    if(b){const label=t==='dark'?'Byt till ljust tema':'Byt till mörkt tema';b.setAttribute('aria-label',label);b.title=label}
    const select=document.getElementById('appearance');if(select&&select.value!==preference)select.value=preference;
  }
  function change(v){preference=valid(v);try{localStorage.setItem(key,preference)}catch{}apply()}
  apply();
  system.addEventListener('change',()=>{if(preference==='system')apply()});
  addEventListener('storage',e=>{if(e.key===key){preference=valid(e.newValue);apply()}});
  document.addEventListener('DOMContentLoaded',()=>{
    apply();document.getElementById('themeToggle')?.addEventListener('click',()=>change(effective()==='dark'?'light':'dark'));
    document.getElementById('appearance')?.addEventListener('change',e=>change(e.target.value));
  });
})();
