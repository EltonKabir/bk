import urllib.request, urllib.error, json, concurrent.futures, time
URL='https://yftpwraijrloocuupyzb.supabase.co/functions/v1/bk-session'
HEADERS={'Origin':'https://eltonkabir.github.io','Content-Type':'application/json'}
def call(msg,ok=True):
 req=urllib.request.Request(URL,data=json.dumps(msg).encode(),headers=HEADERS)
 try:
  with urllib.request.urlopen(req,timeout=25) as r: status,j=r.status,json.load(r)
 except urllib.error.HTTPError as r: status,j=r.code,json.load(r)
 if ok: assert status==200,(status,j)
 return status,j
a=call({'type':'create','name':'Beta A','settings':{'seconds':120,'rounds':1,'thieves':False}})[1]
code=a['state']['code']
b=call({'type':'join','name':'Beta B','code':code})[1]
c=call({'type':'join','name':'Beta C','code':code})[1]
users=[a,b,c]
def f(u,t,ok=True,**kw): return call({'type':t,'code':code,'token':u['token'],**kw},ok)
start=f(a,'start')[1]['state']
host=next(x for x in users if x['state']['you']==start['active'])
guess=[x for x in users if x is not host]
round=f(host,'startTimer')[1]['state'];card=round['card']['id'];name=round['card']['name']
for q in guess:
 s=f(q,'sync')[1]['state'];assert 'name' not in s['card'] and s['canBuzz']
with concurrent.futures.ThreadPoolExecutor(2) as ex: races=list(ex.map(lambda q:f(q,'buzz',False,cardId=card),guess))
assert sum(r[0]==200 for r in races)==1,races
winner=next(r[1]['state']['buzz'] for r in races if r[0]==200)
s=f(host,'right',cardId=card)[1]['state']
assert s['scores'][winner]==1 and s['card']['name']!=name
assert f(guess[0],'buzz',False,cardId=card)[0]!=200
assert f({'token':'wrong'},'sync',False)[0]!=200
s=f(host,'endTurn')[1]['state'];assert s['phase']=='summary'
s=f(host,'nextTurn')[1]['state'];assert s['active']!=host['state']['you']
f(a,'finish')
print('PASS: hosted three-player session, atomic buzz, no celebrity leak, score, stale rejection, invalid access, next speaker and finish')
