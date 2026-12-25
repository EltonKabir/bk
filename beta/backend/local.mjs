import http from 'node:http';
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {api} from './api.mjs';
const web=fileURLToPath(new URL('../web/',import.meta.url));
const bank=JSON.parse(await fs.readFile(path.join(web,'bank.json'),'utf8'));
const rooms=new Map();
const store={
 async create(code,s){if(rooms.has(code))return false;rooms.set(code,structuredClone(s));return true},
 async read(code){return structuredClone(rooms.get(code))},
 async compare(code,version,s){if(rooms.get(code)?.version!==version)return false;rooms.set(code,structuredClone(s));return true}
};
http.createServer(async(req,res)=>{
 try{
  if(req.url==='/api'&&req.method==='POST'){
   let body='';for await(const chunk of req){body+=chunk;if(body.length>32000)throw Error('För stor förfrågan.')}
   const value=await api(store,JSON.parse(body),bank);res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(value));return;
  }
  const route=new URL(req.url,'http://localhost').pathname;
  const file=path.resolve(web,route==='/'?'index.html':'.'+route);
  if(!file.startsWith(web))throw Error('Not found');
  const bytes=await fs.readFile(file);res.writeHead(200,{'Content-Type':({'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css'}[path.extname(file)]||'application/octet-stream')});res.end(bytes)
 }catch(e){res.writeHead(400,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({error:e.message}))}
}).listen(Number(process.env.PORT)||8789,'0.0.0.0',()=>console.log('Beta: http://localhost:8789'));
