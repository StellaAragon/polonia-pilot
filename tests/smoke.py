from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root=Path(__file__).resolve().parents[1]
pw=sync_playwright().start()
b=pw.chromium.launch(executable_path=os.getenv("CHROMIUM","/usr/bin/chromium"),args=['--no-sandbox'])
p=b.new_page(viewport={'width':375,'height':720},has_touch=True)
errors=[]
p.on("pageerror",lambda e: errors.append(str(e)))
def handle(route):
    path=root/route.request.url.split('?')[0].split('/')[-1]
    if route.request.url.startswith('http://localhost/') and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()
p.route('**/*',handle)
p.goto('http://localhost/index.html')
ev=p.evaluate
ev("showEnc(8)")
def click(sel):
    p.locator(sel).first.evaluate("e=>e.click()")
def fits():
    assert ev("document.documentElement.scrollWidth<=innerWidth"),ev('[tab,document.documentElement.scrollWidth,innerWidth]')
def test():
    for width in (320,390,768):
        p.set_viewport_size({'width':width,'height':740})
        ev("showEnc(8)")
        assert ev("document.querySelectorAll('[data-video]').length")==25
        assert ev("document.querySelectorAll('.moreStory').length")==31
        ev("document.querySelector('.moreStory').open=true")
        click('[data-video]')
        assert p.locator('.screen41 iframe').count()==1
        fits()
        click('.pol-media [data-field=seen]')
        ev("go('watch51')")
        assert not p.locator('iframe').count()
        assert p.locator('[data-film]').count()==48
        p.select_option('[data-filter=genre]','A')
        assert 0<p.locator('[data-film]:visible').count()<48
        click('[data-reset]')
        ev("document.querySelectorAll('[data-film]').forEach(c=>c.open=true)")
        fits()
        p.locator('[data-field=episode]').first.fill('7')
        p.locator('[data-field=episode]').first.blur()
        click('[data-video]')
        assert p.locator('.screen41 iframe').count()==1
        click('[data-discuss]')
        assert ev('tab')=='interview' and not p.locator('iframe').count()
        click('[data-kop=good]')
        ev('bkGo()')
        assert ev('tab')=='watch51',ev("tab")
        assert p.locator('[data-field=episode]').first.input_value()=='7'
        ev("go('ex')")
        click('[data-kop=open]')
        assert p.locator('[data-kcard]').count()==45
        assert p.locator('#m h1').first.inner_text()=='Беседы'
        assert p.locator('[data-kfilter]').count()==4
        p.select_option('[data-kfilter=group]','Muzyka')
        assert p.locator('[data-kcard]').count()==6
        click('[data-kop=reset]')
        ev("document.querySelectorAll('[data-kcard]').forEach(c=>c.open=true)")
        fits()
        p.fill('[data-kfilter=query]','Walesa')
        assert p.locator('[data-kcard=lech]').count()==1
        click('[data-kop=reset]')
        click('[data-kop=start][data-id=kom]')
        p.fill('textarea','LOCALTEST')
        click('[data-kop=weak]')
        assert 'Père-Lachaise' in p.locator('#m').text_content()
        click('[data-kop=good]')
        assert 'serce' in p.locator('#m').text_content()
        click('[data-kop=good]')
        assert not ev("JSON.stringify(localStorage).includes('LOCALTEST')")
        click('[data-kop=repeat]')
        assert 'kompozytorów' in p.locator('#m').text_content()
        print(width,'ok')
    ev("showEnc(5)")
    assert p.locator('[data-trad-star]').count()==47
    click('[data-trad-star=wigilia]')
    assert p.locator('[data-trad-star=wigilia]').get_attribute('aria-pressed')=='true'
    click('[data-trad-filter]')
    assert p.locator('[data-trad-star]').count()==1
    click('[data-trad-profile]')
    assert 'Wigilia' in p.locator('.family-trad-profile').text_content()
    ev("document.querySelector('#bioPanel').open=true;document.querySelector('.family-trad-hints').open=true;document.querySelector('.family-trad-prompt').open=true")
    p.locator('[data-trad-answer]').first.fill('LOCALFAMILYTEST')
    click('[data-trad-append]')
    assert 'LOCALFAMILYTEST' in p.locator('#story-ru').input_value()
    fits()
    p.reload()
    ev("showEnc(5)")
    assert p.locator('[data-trad-star=wigilia]').get_attribute('aria-pressed')=='true'
    click('[data-trad-star=wigilia]')
    assert p.locator('[data-trad-star=wigilia]').get_attribute('aria-pressed')=='false'
    p.reload()
    ev("go('knowledge')")
    p.select_option('[data-kfilter=mode]','weak')
    assert p.locator('[data-kcard=kom]').count()
    for screen in ['learn','atlas45','shelf','music','lessons45','tests45','say','ex','home']:
        ev("go('%s')"%screen)
        assert ev("tab")==screen
    assert not errors,errors
    b.close()
    pw.stop()
if __name__=='__main__':
    test()
