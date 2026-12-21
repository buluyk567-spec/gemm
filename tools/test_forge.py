"""Offline Edge test for isometric P00. Accepts the HD export or the base game."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
target = Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT/'game/index.html'
out = ROOT/'audit-local/qa-020'
out.mkdir(parents=True,exist_ok=True)


def approach(browser, manual):
    page=browser.new_page(offline=True, viewport={"width":1366,"height":768},
                          reduced_motion="reduce" if manual else "no-preference")
    errors=[]
    page.on('pageerror',lambda ex:errors.append(str(ex)))
    page.goto(target.as_uri())
    page.get_by_role("button",name="Mulai perjalanan").click()
    page.evaluate("""()=>{
      const render=P00.Renderer.prototype.draw;
      P00.Renderer.prototype.draw=function(s,t,dt,opts){
        render.call(this,s,t,dt,opts);
        window.obs={s,opts,cam:this.camera};
      };
    }""")
    answers=page.locator('#answers button')
    def read():
        for _ in range(120):
            if not page.locator('#reader').is_visible():
                return
            (answers.first if manual and page.get_by_text('Lingkaran terbelah',exact=True).count()==0
             and page.get_by_text('Tetap di camp',exact=True).count()==0 else answers.last).click()
        raise AssertionError("Dialogue did not finish")

    read()
    page.keyboard.press("q")
    page.wait_for_function("obs.s.guide>0")
    page.keyboard.down("Shift")
    page.keyboard.down("d")
    page.wait_for_function("obs.s.hero.x>="+("212" if not manual else "220"))
    page.keyboard.up("d")
    page.keyboard.up("Shift")
    for phase in ["oren","plate","book","route","camp"]:
        page.wait_for_function("phase=>obs.s.phase===phase",arg=phase)
        page.wait_for_timeout(600)
        page.screenshot(path=out/f"{phase}-{manual}.png")
        if phase=="oren" and manual:
            page.keyboard.press("e")
        else:
            x,y=page.evaluate("""()=>{
              const o=P00.goal(obs.s),p=obs.cam.screen(o);
              return [p.x/obs.cam.width*innerWidth,(p.y-6)/240*innerHeight];
            }""")
            page.mouse.click(x,y)
        page.locator('#reader').wait_for(state="visible",timeout=12000)
        if phase=="oren":
            page.screenshot(path=out/f"dialog-{manual}.png")
        read()
    page.get_by_text("Satu mangkuk",exact=True).wait_for()
    assert not errors,errors
    page.close()


if __name__=="__main__":
    with sync_playwright() as api:
        browser=api.chromium.launch(channel="msedge")
        for manual in [True, False]:
            approach(browser,manual)
        browser.close()
