import asyncio, json, re, urllib.request, pathlib, websockets
base=pathlib.Path(__file__).resolve().parents[1]
url=re.search(r"BK_REALTIME_URL='([^']+)'",(base/'web/config.js').read_text())[1]
api=re.search(r"BK_ENDPOINT='([^']+)'",(base/'web/config.js').read_text())[1]
def call(msg):
 req=urllib.request.Request(api,data=json.dumps(msg).encode(),headers={'Origin':'https://eltonkabir.github.io','Content-Type':'application/json'})
 with urllib.request.urlopen(req,timeout=25) as r:return json.load(r)
async def test():
 a=await asyncio.to_thread(call,{'type':'create','name':'Realtime test A','settings':{'thieves':False}})
 s=a['state'];assert s.get('channel')
 topic='realtime:'+s['channel']
 async with websockets.connect(url,open_timeout=15) as ws:
  await ws.send(json.dumps({'topic':topic,'event':'phx_join','payload':{'config':{'broadcast':{'ack':False,'self':False},'presence':{'enabled':False},'postgres_changes':[],'private':False}},'ref':'1','join_ref':'1'}))
  while True:
   msg=json.loads(await asyncio.wait_for(ws.recv(),10))
   if msg['event']=='phx_reply':
    assert msg['payload']['status']=='ok',msg;break
  print('WebSocket joined',flush=True)
  await asyncio.to_thread(call,{'type':'join','code':s['code'],'name':'Realtime test B'})
  while True:
   msg=json.loads(await asyncio.wait_for(ws.recv(),15))
   if msg['event']=='broadcast':
    assert msg['payload']['event']=='changed',msg
    assert msg['payload']['payload']['revision']==1,msg
    print('PASS: live database broadcast received; revision only',flush=True);break
asyncio.run(test())
