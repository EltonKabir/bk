// Bundle these local modules into the Supabase Edge Function "bk-session".
// Use the service-role key ONLY in the function environment, never in the browser.
import {api} from './api.mjs';
import bank from './bank.json' with {type:'json'};
const base=Deno.env.get('SUPABASE_URL')!;
const secret=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const origin=Deno.env.get('BK_ORIGIN')||'https://eltonkabir.github.io';
const cors={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'content-type, apikey, authorization','Cache-Control':'no-store','Content-Type':'application/json'};
const call=async(query:string,method='GET',body?:unknown,path='bk_rooms')=>{
 const r=await fetch(base+'/rest/v1/'+path+query,{method,headers:{apikey:secret,Authorization:'Bearer '+secret,'Content-Type':'application/json',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});
 if(r.status===409)return null;
 if(!r.ok)throw Error('Servern kunde inte spara spelet.');
 return await r.json();
};
const record=(code:string,s:any)=>({code,revision:s.version,expires_at:new Date(s.expires).toISOString(),state:s});
const store={
 async create(code:string,s:any){return !!(await call('','POST',record(code,s)))},
 async read(code:string){return (await call('?code=eq.'+code+'&select=state'))?.[0]?.state},
 async compare(code:string,revision:number,s:any){return !!(await call('?code=eq.'+code+'&revision=eq.'+revision,'PATCH',record(code,s)))?.length}
};
Deno.serve(async(req)=>{
 if(req.headers.get('origin')!==origin)return new Response('Forbidden',{status:403});
 if(req.method==='OPTIONS')return new Response(null,{headers:cors});
 if(req.method!=='POST')return new Response(null,{status:405,headers:cors});
 try{
  const body=await req.text();if(body.length>32000)throw Error('För stor förfrågan.');
  const msg=JSON.parse(body);
  if(msg.type==='create'||msg.type==='join'){
   // Cloud edge IP is used only as a salted digest for a short-lived counter.
   const ip=req.headers.get('cf-connecting-ip')||req.headers.get('x-real-ip')||req.headers.get('x-forwarded-for')?.split(',')[0]||'unknown';
   const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(secret+':'+ip));
   const bucket=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')+':'+msg.type;
   const limit=msg.type==='create'?4:25;
   if(!await call('','POST',{p_bucket:bucket,p_limit:limit},'rpc/bk_allow_attempt'))return new Response(JSON.stringify({error:'För många försök. Vänta en minut.'}),{status:429,headers:cors});
  }
  return new Response(JSON.stringify(await api(store,msg,bank)),{headers:cors});
 }catch(e){return new Response(JSON.stringify({error:e instanceof Error?e.message:'Okänt fel.'}),{status:400,headers:cors})}
});
