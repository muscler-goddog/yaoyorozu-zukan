import sys,asyncio
from playwright.sync_api import sync_playwright
src=sys.argv[1];tag=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for name,vw,vh,mob in [('pc',1280,900,False),('sp',390,844,True)]:
        pg=b.new_page(viewport={'width':vw,'height':vh},device_scale_factor=1,is_mobile=mob,has_touch=mob)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith('file:') and not r.request.url.startswith('data:') else r.continue_())
        pg.goto('file://'+src);pg.wait_for_timeout(800)
        # scroll to tabs
        pg.evaluate("document.getElementById('tabs')&&document.getElementById('tabs').scrollIntoView()");pg.wait_for_timeout(300)
        pg.screenshot(path=f'/home/claude/shots/{tag}_{name}_tabs.png')
        # click a category (仏) then
        for sel in ['#tabs button[data-g="神・仏"]','#subtabs button[data-c="仏"]']:
            el=pg.query_selector(sel)
            if el: el.click();pg.wait_for_timeout(200)
        pg.evaluate("innerWidth>600?window.scrollTo(0,document.querySelector('.listtop').getBoundingClientRect().top+scrollY-140):window.scrollTo(0,document.querySelector('.tabbar').getBoundingClientRect().top+scrollY-72)");pg.wait_for_timeout(200)
        pg.screenshot(path=f'/home/claude/shots/{tag}_{name}_tabs2.png')
        pg.click('#sbtn');pg.wait_for_timeout(400)
        pg.screenshot(path=f'/home/claude/shots/{tag}_{name}_search.png')
        sw=pg.evaluate("document.documentElement.scrollWidth");print(name,'scrollWidth',sw,'errors',errs)
        pg.close()
    b.close()
