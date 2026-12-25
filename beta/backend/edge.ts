// Bundle these local modules into the Supabase Edge Function "bk-session".
// Use the service-role key ONLY in the function environment, never in the browser.
import {api} from './api.mjs';
import bank from '../web/bank.json' with {type:'json'};
const base=Deno.env.get('SUPABASE_URL')!;
const secret=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const origin=Deno.env.get('BK_ORIGIN')||'https://eltonkabir.github.io';
const cors={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'content-type, apikey, authorization','Cache-Control':'no-store','Content-Type':'application/json'};
const call=async(query:string,method='GET',body?:unknown)=>{
 const r=await fetch(base+'/rest/v1/bk_rooms'+query,{method,headers:{apikey:secret,Authorization:'Bearer '+secret,'Content-Type':'application/json',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body)});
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
  return new Response(JSON.stringify(await api(store,JSON.parse(body),bank)),{headers:cors});
 }catch(e){return new Response(JSON.stringify({error:e instanceof Error?e.message:'Okänt fel.'}),{status:400,headers:cors})}
});
