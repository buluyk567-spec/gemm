"""Observe player input, profile motion and the forge staging in an offline Edge run."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
target = Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT/'game/index.html'
out = ROOT/'audit-local/qa-015'
out.mkdir(parents=True,exist_ok=True)

def approach(browser,side):
    page=browser.new_page(offline=True,viewport={"width":1366,"height":768},
                          reduced_motion="reduce" if side=="right" else "no-preference")
    errors=[]
    page.on('pageerror',lambda ex:errors.append(str(ex)))
    page.goto(target.as_uri())
    page.get_by_role("button",name="Mulai perjalanan").click()
    page.evaluate("""()=>{
      const draw=P00.drawCast,render=P00.Renderer.prototype.draw;
      window.obs={frames:0,errors:[],moving:new Set()};
      P00.Renderer.prototype.draw=function(s,t,dt,opts){
        obs.s=s;obs.opts=opts;obs.cam=this.camera;
        return render.call(this,s,t,dt,opts);
      };
      P00.drawCast=function(c,img,h,t,opt){
        const tx=c.getTransform().e/3+Math.round(obs.cam.x);
        if(opt.oren){
          obs.frames++;
          if(h.x+tx!==598||h.y!==190||h.moving)obs.errors.push("Oren translated");
          obs.face=h.face;
        }else{
          const expected=obs.opts.reading?[550,198]:[obs.s.hero.x,obs.s.hero.y];
          if(h.x!==expected[0]||h.y!==expected[1])obs.errors.push("wrong staging");
          if(h.moving)obs.moving.add(h.face);
          obs.x=h.x;obs.dir=h.face;
        }
        return draw.apply(this,arguments);
      };
      for(const fps of [30,60]){
        const s=P00.newState();s.hero.profiles=true;
        for(let i=0;i<fps;i++)P00.walk(s,1,0,1/fps);
        if(Math.abs(s.hero.x-196)>1e-6||Math.abs(s.hero.gait-61/26)>1e-6)
          throw Error("movement drift "+fps);
      }
    }""")
    for _ in range(8):
        page.locator('#answers button').first.click()
    page.keyboard.down('Shift')
    page.keyboard.down('d')
    page.wait_for_function('obs.s.hero.x>'+('650' if side=='right' else '545'),timeout=20000)
    page.keyboard.up('d')
    page.keyboard.up('Shift')
    page.wait_for_timeout(500)
    if side=='manual':
        page.keyboard.down('d')
        page.wait_for_function('obs.s.hero.x>574')
        page.keyboard.up('d')
        page.wait_for_timeout(600)
        page.screenshot(path=out/'sebelum.png')
        page.keyboard.press('e')
    else:
        x,y=page.evaluate("[(598-obs.cam.x)/obs.cam.width*innerWidth,(144-obs.cam.top)/240*innerHeight]")
        page.mouse.click(x,y)
    page.wait_for_function('obs.opts.reading && obs.x===550',timeout=6000)
    page.wait_for_timeout(480)
    if side=='manual':
        page.screenshot(path=out/'bicara.png')
    data=page.evaluate("""()=>({errors:obs.errors,frames:obs.frames,walking:[...obs.moving],
      x:obs.s.hero.x,stage:obs.x,heroFace:obs.dir,orenFace:obs.face})""")
    assert not errors and not data["errors"] and data["frames"]>10 and 2 in data["walking"],(errors,data)
    assert data["heroFace"]==2 and data["orenFace"]==6 and data["stage"]==550,data
    if side!="manual":
        assert abs(data["x"]-(620 if side=="right" else 576))<=2,data
    print(side,data)
    page.close()

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="msedge")
    for side in ["manual","left","right"]:
        approach(browser,side)
    browser.close()
