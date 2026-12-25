from playwright.sync_api import sync_playwright
import time, subprocess, pathlib
root=pathlib.Path(__file__).resolve().parents[1]
server=subprocess.Popen(['node',str(root/'backend/local.mjs')],stdout=subprocess.PIPE)
try:
 time.sleep(.6)
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--no-zygote'])
  pages=[b.new_context(viewport={'width':390,'height':844}).new_page() for _ in range(3)]
  errors=[]
  for page in pages:
   page.on('pageerror',lambda e: errors.append(str(e)))
   page.goto('http://127.0.0.1:8789/')
  a=pages[0]; a.locator('[data-action=setup]').click();a.locator('#name').fill('Elton');a.locator('#thieves').select_option('off');a.locator('[data-action=create]').click()
  code=a.locator('.code').inner_text().replace(' ','')
  for page,name in zip(pages[1:],['Leona','Liam']):
   page.locator('[data-action=joinForm]').click();page.locator('#name').fill(name);page.locator('#code').fill(code);page.locator('[data-action=join]').click();page.locator('.code').wait_for()
  a.get_by_text('Liam',exact=True).wait_for();a.locator('[data-action=start]').click()
  for page in pages: page.locator('#timer').wait_for()
  exp=next(page for page in pages if page.locator('[data-action=startTimer]').count())
  exp.locator('[data-action=startTimer]').click();exp.locator('.word').wait_for()
  guess=[page for page in pages if page!=exp]
  for page in guess:
   page.locator('[data-action=buzz]:enabled').wait_for()
   assert page.locator('.word').count()==0
  guess[0].locator('[data-action=buzz]').click()
  exp.locator('[data-action=right]').wait_for()
  guess[1].locator('[data-action=buzz]:disabled').wait_for()
  exp.locator('[data-action=right]').click()
  for page in guess: page.locator('[data-action=buzz]:enabled').wait_for()
  guess[1].reload();guess[1].locator('[data-action=buzz]:enabled').wait_for()
  exp.locator('[data-action=endTurn]').click();exp.locator('[data-action=nextTurn]').click()
  for page in pages: page.locator('#timer').wait_for()
  assert not errors,errors
  print('PASS: three separate browser sessions, create/join, buzz lock, score, reload and next turn')
  b.close()
finally: server.terminate()
