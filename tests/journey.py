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
errors=[]
t.on('pageerror',lambda e:errors.append(str(e)))
def click(s):t.click(s)
def close():click('#dismiss')
def lab(i):click('#tools button:nth-child('+str(i)+')')
def xp():print(t.inner_text('#journey'),flush=True)
def solve(pattern):
 for word in pattern:
  opt=t.locator('.options button').filter(has_text=word)
  assert opt.count()==1,(word,t.inner_text('.options'))
  opt.click()
t.goto('http://127.0.0.1:8000/'+('en.html' if en else ''))
for w in [1440,1060,901,801,768,390,320]:
 t.set_viewport_size(dict(width=w,height=850))
 assert t.evaluate('document.body.scrollWidth<=innerWidth')
for app in ['profile','ask','desk']:
 click('[data-app='+app+']')
 if app=='ask':click('.workspace .st-row button')
 if app=='desk':
  click('.icons button:nth-child(3)')
  t.fill('.window input','xp');t.press('.window input','Enter')
  click('.win-bar button');click('.taskbar div button')
  assert t.is_visible('.window')
  click('.win-bar button:last-child')
 assert t.evaluate('document.querySelector("#studio").scrollWidth<=document.querySelector("#studio").clientWidth+1')
 close()
for d in t.locator('.project-actions .try').all():
 d.click();assert t.is_visible('#studio');close()
click('.skill-card .try');close()
click('#passport button:last-child');assert t.locator('.options').count()==0;close()
lab(1);click('#studio .workspace>button');t.wait_for_selector('td');print('SQL',t.inner_text('td:first-child')[:24]);t.fill('textarea','DROP TABLE hotel');click('#studio .workspace>button');t.get_by_text('SELECT only',exact=False).wait_for();close()
lab(2);solve(['Switch port','LAN','DNS'] if en else ['Porta do','LAN','DNS']);close()
lab(3)
for i in range(1,4):click('.workspace .st-row button:nth-child('+str(i)+')')
assert '✂' in t.inner_text('.paper');close()
lab(4);t.locator('#studio select').first.select_option(index=1);assert t.locator('td').count()==28;close()
lab(5);solve(['Confirm','Resume','Confirm'] if en else ['Confirmar','Retomar','Confirmar']);close()
lab(6)
for _ in range(15):click('.workspace>button')
a=list(map(int,t.locator('.sort-bars span').all_inner_texts()));assert a==sorted(a);close()
lab(7);solve(['- 1','Number']);close()
lab(8);solve(['AM5','DDR5','SSD']);close()
click('#passport button:last-child');solve(['0.9','SUM','i < arr','map']);close();xp()
for cmd in ['2022','leonardo.sys']:
 t.fill('#terminal-input',cmd);t.press('#terminal-input','Enter')
click('.hero a[href="#arcade"]')
t.set_viewport_size(dict(width=390,height=820))
cards=t.locator('#arc-board button')
for i in [0,3,1,4,2,5]:cards.nth(i).click()
click('#arc-next')
for _ in range(3):
 a,b1=map(int,re.findall(r'\d+',t.inner_text('#arc-task'))[-2:])
 next(c for c in cards.all() if int(re.sub(r'\D','',c.inner_text()))==a*b1).click()
click('#arc-next')
for i in [0,4,8]:cards.nth(i).click()
click('#arc-theme');xp()
t.reload();xp();assert '20/20' in t.inner_text('#journey')
assert t.inner_text('#live-score')=='850 XP'
click('#passport button:nth-of-type(2)');assert t.locator('.won').count()==20;close()
t.set_viewport_size(dict(width=1280,height=820));click('[data-app=desk]');click('.icons button:nth-child(2)')
r=t.locator('.win-bar b').bounding_box();t.mouse.move(r['x']+20,r['y']+15);t.mouse.down();t.mouse.move(400,300);t.mouse.up();assert t.locator('.win-bar b').bounding_box()['x']>r['x'];close()
assert not errors,errors
print('PASS')
b.close()
