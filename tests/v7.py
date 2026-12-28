from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv("CHROME"))
 for lang,width,theme in [('index.html',1280,'dark'),('en.html',375,'light')]:
  t=b.new_page(viewport=dict(width=width,height=820),reduced_motion='reduce')
  t.set_default_timeout(2300)
  errors=[]
  t.on('pageerror',lambda e:errors.append(str(e)))
  t.goto('http://127.0.0.1:8000/'+lang+'?theme='+theme)
  print(errors,flush=True)
  assert 'Arrastão' in t.inner_text('.experience')
  def launch(k):
   t.click('.avenue [data-app='+k+']')
   t.wait_for_selector('#studio[open]')
   assert t.evaluate('document.querySelector("#studio").scrollWidth<=document.querySelector("#studio").clientWidth+1')
  def close():t.click('#dismiss')
  launch('city')
  t.click('.road button:nth-of-type(3)')
  t.click('.workspace .prime')
  for i in [0,1,0]:
   t.locator('.workspace .st-row button').nth(i).click()
   t.locator('.workspace button').last.click()
  assert '3/3' in t.inner_text('.workspace')
  close()
  launch('insights')
  a=t.inner_text('.brief strong')
  t.fill('.workspace input','20')
  assert t.inner_text('.brief strong')!=a
  t.locator('.workspace .st-row button').last.click()
  t.locator('.weekplot button').last.click()
  close()
  launch('recruit')
  assert 'Einstein' in t.inner_text('.brief')
  t.locator('.workspace .st-row button').last.click()
  assert 'React' in t.inner_text('.brief')
  close()
  launch('daily')
  assert not errors,errors
  print(lang,'PASS')
 b.close()
