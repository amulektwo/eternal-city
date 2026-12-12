"""Capture fixed-hour compositor views using the checkout's own assets.
From the repo root run python3 tools/refinement-views.py NEW_OUTPUT_DIR [mobile].
Requires Chrome, Playwright for Python and local city assets. No reader tests.
"""
import atexit, hashlib, http.server, json, os, pathlib, re, sys, threading
from playwright.sync_api import sync_playwright

out = pathlib.Path(sys.argv[1]).resolve()
if pathlib.Path.cwd().resolve() in out.parents:
    sys.exit("Keep evidence outside the repository")
lock = pathlib.Path("/tmp/eternal-city-gpu.lock")
lock.mkdir()
atexit.register(lock.rmdir)
raw = pathlib.Path("index.html").read_bytes()
sha = re.search(rb"@BUILD_WITNESS@\*/'([0-9a-f]{64})", raw)[1]
assert hashlib.sha256(raw.replace(sha, b"0"*64)).hexdigest() == sha.decode()
out.mkdir(parents=True)
log = (out/"results.txt").open("w")
mobile = "mobile" in sys.argv
errors = []
def err(m):
    errors.append(m)
    print(m[:1200])

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass

server = http.server.ThreadingHTTPServer(("127.0.0.1",0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
def record(*args):
    print(*args, file=log, flush=True)
    print(*args)

with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',args=['--use-angle=metal'])
 t=b.new_page(viewport={'width':1024 if mobile else 1280,'height':768 if mobile else 828},has_touch=mobile,reduced_motion='reduce')
 t.on('pageerror',lambda e:err(str(e)))
 t.on('console',lambda m:err(m.text) if m.type=='error' else None)
 t.on('requestfailed',lambda r: print('failed',r.url[:120],r.failure))
 t.set_default_timeout(48000)

 t.goto(f'http://127.0.0.1:{server.server_port}/index.html'+'?autostart=1&pos=0,18&hour=fixed&test='+sha.decode(),wait_until='domcontentloaded')
 ev=t.evaluate
 for _ in range(150):
  assert not errors,errors
  if ev('!!(window.__CITY && (window.__CITY && __CITY.harvest.fruitLit.length===12))'):break
  t.wait_for_timeout(300)
 ev=t.evaluate
 for _ in range(150):
  assert not errors,errors
  if ev('!!(window.__CITY && (__CITY.light.gold && __CITY.slots.gateArch))'):break
  t.wait_for_timeout(300)
 t.wait_for_timeout(3000)
 record(ev('''()=>{const c=__CITY, gl=document.querySelector("canvas").getContext("webgl2");return [c.buildWitness,c.light,c.tier,c.paused,c.pos,gl?.getParameter(gl.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL)]}'''))
 assert ev("__CITY.harvest.fruitLit.length===12 && __CITY.light.gold && __CITY.slots.gateArch && true")
 record(ev("window.__ETERNAL_LIGHT_AUDIT__?.()"))

 t.add_style_tag(content='body > :not(canvas){visibility:hidden!important}canvas{visibility:visible!important}')
 poses=[('court',[0,2,37,0,16,0]),('base',[4,4,9,0,.3,1]),('down',[0,8,2,0,0,0]),('bark',[1,3,6,0,7,0]),('up',[0,1.7,13,0,22,0]),('canopy',[18,30,16,7,29,4]),('fruit',[1,23.65,13.5,0,23.35,10.4]),('crown',[13,38,48,0,34,0]),('pillar',[48,58,98,0,48,0]),('aerial',[1,82,6,0,0,0]),('plaza',[0,9,19,0,1,0]),('street',[0,2,73,0,16,0]),('throne',[0,3,-60,0,16,0]),('sanctuary',[52,2,-6,0,14,0]),('fountain',[-44,2,8,0,12,0]),('gateway',[0,4,122,0,9,0]),('rampart',[-40.5,10.2,111.3,0,20,0]),('skyline',[0,50,173,0,37,0])]
 poses += [('full',[0,4,53,0,23,0]),('under',[0,5,18,0,27,0]),('deck',[0,1.7,140,0,12,0]),('altar',[65,2.5,-6,85,5,-6]),('hall',[0,3,-61,0,5,-81]),('gold',[0,2,55,0,0,39]),('bridge',[-75,2,-130,-87,3,-151]),('sea',[-122,18,71,-233,-6,134])]
 for n,pose in poses:
  ev('p=>{const f=__CITY.flight;f.mode="hover";f.hp.set(...p.slice(0,3));f.hl.set(...p.slice(3))}',pose)
  t.wait_for_timeout(650)
  if n=="sanctuary": (out/"reverse.json").write_text(json.dumps(ev("__CITY.census()")))
  t.screenshot(path=out/(n+'.png'))
  record(n,ev('[__CITY.triangles,__CITY.drawCalls,__CITY.fps]'))
 for i in range(12):
  ev('i=>{let f=__CITY.flight, v=__CITY.fruits[i].pos; f.hp.set(v.x*1.29,v.y+.25,v.z*1.29);f.hl.copy(v)}',i)
  t.wait_for_timeout(320)
  t.screenshot(path=out/f'fruit-{i}.png')
 record(ev('__CITY.fruits.map(f=>[f.id,f.lit,f.top.toArray()])'))
 assert not errors
 b.close()
