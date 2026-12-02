# Full-page screenshots, desktop + mobile. Run: python3 tools/shoot.py [base_url]
import sys, os
from playwright.sync_api import sync_playwright
base=sys.argv[1] if len(sys.argv)>1 else "http://localhost:8765"
out=os.path.join(os.path.dirname(__file__),"..","screens"); os.makedirs(out,exist_ok=True)
pages=["", "products/", "collections/sliding-windows/", "products/aero/", "products/flex/", "contact/"]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome") if os.path.exists("/usr/bin/google-chrome") else p.chromium.launch()
    for label,vp,dpr in [("desktop",{"width":1440,"height":900},1),("mobile",{"width":390,"height":844},2)]:
        ctx=b.new_context(viewport=vp,device_scale_factor=dpr,is_mobile=(label=="mobile"),has_touch=(label=="mobile"))
        pg=ctx.new_page()
        for name in pages:
            pg.goto(f"{base}/{name}",wait_until="networkidle")
            pg.evaluate("""async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}window.scrollTo(0,0);await Promise.all([...document.images].map(i=>i.decode?i.decode().catch(()=>{}):0));}""")
            pg.wait_for_timeout(1200)
            nm=name.strip("/").replace("/","-") or "home"
            pg.screenshot(path=f"{out}/{nm}-{label}.png",full_page=True)
            
        ctx.close()
    b.close()
print("done")
