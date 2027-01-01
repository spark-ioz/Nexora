from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(args=['--no-sandbox'])
 t=b.new_page(viewport={'width':390,'height':830})
 t.set_default_timeout(1800)
 t.on("pageerror",lambda e:print(e))
 t.on("console",lambda e:print(e.text[:200]))
 t.add_init_script("""window.Native={start:()=>null,theme:()=>localStorage.theme||'auto',mode:x=>localStorage.theme=x,uuid:()=>crypto.randomUUID(),list:()=>localStorage.notes||'[]',save:s=>{let x=JSON.parse(s);localStorage.notes=JSON.stringify([x,...JSON.parse(Native.list()).filter(n=>n.id!==x.id)]);return true}}""")
 t.goto(Path('app/src/main/assets/index.html').resolve().as_uri())
 def click(k):t.locator('[data-do="'+k+'"]').first.click()
 def shot(k):
  t.wait_for_timeout(320);t.screenshot(path=k+'.png')
 shot('empty')
 for title,sub,body in [('Process scheduling','Operating systems','Round robin and shortest job first'),('Binary search trees','Algorithms','Traversal, insertion and deletion'),('Edge detection','Machine vision','The Sobel operator estimates intensity gradients.'),('Gradient boosting','Machine learning','Each tree corrects the residuals of the previous model.')]:
  click('add')
  for field,v in zip(['title','subject','body'],[title,sub,body]):t.fill('#'+field,v)
  if title.startswith('Gradient'):click('star');click('pin')
  click('done')
 t.reload();shot('home');click('toggle');shot('dark')
 click('Subjects');shot('subjects');click('group:0');t.locator('article').first.click();shot('edit');click('trash')
 click('Settings');click('Bin');assert t.locator('article').count()==1
 t.locator('article button').click();click('Library');t.fill('#query','gradients');assert t.locator('article').count()==1
 click('Saved');assert t.locator('article').count()==1
 click('add');t.fill('#title','<img src=bad>'+'A'*150);t.wait_for_timeout(800);t.reload()
 assert t.locator('article').count()==5 and t.locator('img').count()==0
 for w in [320,393,720]:
  t.set_viewport_size(dict(width=w,height=750))
  for k in ['Library','Subjects','Saved','Settings']:
   click(k);assert t.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,k)
 print('passed')
