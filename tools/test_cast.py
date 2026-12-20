"""Offline browser checks for local Aether and Oren atlases. Requires Playwright and Edge."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
target = Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT/'game/index.html'
out = ROOT/'audit-local/qa-015'
out.mkdir(parents=True, exist_ok=True)

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge")
    page = browser.new_page(viewport={"width":1366,"height":768},offline=True,reduced_motion='no-preference')
    errors = []
    page.on("pageerror",lambda exc:errors.append(str(exc)))
    page.on("console",lambda msg:errors.append(msg.text) if msg.type=="error" else None)
    page.on("request",lambda request:errors.append(request.url[:80]) if request.url.startswith("http") else None)
    page.goto(target.as_uri())
    def click(label):
        page.get_by_role("button",name=label,exact=True).click(timeout=4500)
    click("Galeri karakter")
    click("Jeda")
    def shot(name):
        page.screenshot(path=out/(name+".png"))
    def digest():
        return page.evaluate("""async()=>{
          const img=document.querySelector(".showcase canvas").toDataURL();
          return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(img)))).join(",");
        }""")
    click("Diam")
    shot('galeri')
    still=digest()
    page.wait_for_timeout(160)
    assert still==digest()
    click("Jalan")
    for direction in ["Depan","Belakang","Kiri","Kanan"]:
        click(direction)
        frames=set()
        for _ in range(6):
            click("Satu frame")
            frames.add(page.locator(".cast-footer span").inner_text())
        assert len(frames)==6,frames
        shot("jalan-"+direction)
    click("Lari")
    click("Putar")
    prev=digest()
    page.wait_for_timeout(230)
    assert digest()!=prev
    page.set_viewport_size({"width":390,"height":844})
    shot("galeri-kecil")
    assert page.locator("#overlay").evaluate("e=>e.scrollWidth<=e.clientWidth")
    page.keyboard.press("Escape")
    click("Mulai perjalanan")
    intro=page.locator("#line").inner_text()
    page.keyboard.press("Escape")
    click("Galeri karakter")
    click("‹  Kembali")
    click("Lanjutkan")
    assert page.locator("#line").inner_text()==intro and intro
    assert not errors,errors
    print("PASS: gallery, 4 x 6 poses, idle, playback, pause, mobile, return to dialogue, offline")
    browser.close()
