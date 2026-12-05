import sys
from playwright.sync_api import sync_playwright
src=sys.argv[1];tag=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for name,vw,vh,mob in [('pc',1280,900,False),('sp',390,844,True)]:
        pg=b.new_page(viewport={'width':vw,'height':vh},is_mobile=mob,has_touch=mob)
        pg.route('**/*',lambda r:r.abort() if not r.request.url.startswith(('file:','data:')) else r.continue_())
        pg.goto('file://'+src);pg.wait_for_timeout(600)
        pg.click('#sbtn');pg.wait_for_timeout(400)
        pg.click('.sbody .scat button[data-c="花"]')
        for sel in ['.st.sa[data-a="水"]','.st.sa[data-a="月"]','.st[data-g="癒やし"]','.st[data-g="浄化"]']:
            el=pg.query_selector(sel); el and el.click()
        pg.fill('#sq','観音')
        pg.screenshot(path=f'shots/{tag}_{name}_s1.png')
        pg.evaluate("document.getElementById('sbody').scrollTop=9999");pg.wait_for_timeout(200)
        pg.screenshot(path=f'shots/{tag}_{name}_s2.png')
        pg.close()
    b.close()
