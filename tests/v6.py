"""Run with Python and Playwright against the local HTTP server."""
import re, sys
from playwright.sync_api import sync_playwright
pw=sync_playwright().start()
b=pw.chromium.launch()
t=b.new_page(reduced_motion='reduce')
t.set_default_timeout(20000)
# Keep the card order stable in this test only.
t.add_init_script("Math.random=()=>0.999999")
en='en' in sys.argv
t.goto('http://127.0.0.1:8000/'+('en.html' if en else ''))
errors=[]
t.on('pageerror',lambda e:errors.append(str(e)))
def click(q): t.click(q)
en='en' in sys.argv
w=390 if en else 1300
t.set_viewport_size(dict(width=w,height=820))
if en:click('.theme')
for k in ['hotel','arena','wires','builder','universe','code','interview','pet','museum','install']:
 t.goto('http://127.0.0.1:8000/'+('en.html' if en else '')+'?app='+k)
 t.wait_for_selector('#studio[open]')
 print(k,t.inner_text('#stitle'),t.evaluate('document.querySelector("#studio").scrollWidth - document.querySelector("#studio").clientWidth'),flush=True)
 assert t.evaluate('document.querySelector("#studio").scrollWidth <= document.querySelector("#studio").clientWidth+1'),k
 if k=='hotel':
  t.locator('.workspace input').nth(1).fill('7')
  for i in range(30):click('#studio .prime')
  assert t.locator('.history-bars i').count()==30
  print(t.inner_text('.totals'));t.reload();assert t.locator('.history-bars i').count()==30
 if k=='arena':
  click('.workspace .st-row button:last-child')
  for i in range(5):click('.choices button:last-child')
  print(t.inner_text('.workspace'))
 if k=='wires':
  for i,j in [(1,3),(1,3),(1,2),(2,3),(3,4),(3,5),(3,6)]:
   for n in (i,j):t.locator('.netmap button').nth(n-1).click()
  assert len(t.locator('.netmap line').all())==5
 if k=='builder':
  for i in range(5):
   part=t.locator('.tray button').nth(i);slot=t.locator('.board button').nth(i)
   if i==0 and not en:part.drag_to(slot)
   else:part.click();slot.click()
  click('.workspace .st-row button')
  assert 'POST' in t.inner_text('.outcome')
 if k=='universe':
  for i in range(6):t.locator('.planet').nth(i).click()
  assert 'Portifolio' in t.locator('.planet-info a').get_attribute('href')
 if k=='code':
  click('.prime')
  frm=t.frame_locator('iframe')
  frm.locator('button').click();assert frm.locator('button').inner_text()=='1'
  t.locator('.editor textarea').first.fill('<h2>Demo</h2><button>+1</button>');click('.prime');assert frm.locator('h2').inner_text()=='Demo'
 if k=='interview':
  for i in range(4):
   t.fill('.workspace textarea','SQL');click('.workspace>button');click('.workspace .st-row button:last-child')
  assert '4/4' in t.inner_text('.workspace')
 if k=='museum':
  for i in range(4):
   t.locator('.workspace .st-row button').nth(i).click()
   t.wait_for_function('document.querySelector(".archive").naturalWidth>0')
assert not errors,errors
b.close()
