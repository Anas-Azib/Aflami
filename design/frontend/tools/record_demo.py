"""Record Sara's journey in the Aflami front end as video frames (30 fps), with a visible cursor.
Usage: record_demo.py FRONTEND_INDEX_HTML FRAMES_DIR
Then: ffmpeg -framerate 30 -i FRAMES_DIR/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 20 Aflami_Sara_Journey.mp4
Each frame is a real screenshot of the front end (light appearance); still moments repeat the last frame."""
import os, shutil, sys
from playwright.sync_api import sync_playwright
from PIL import Image

URL, OUT = "file://" + sys.argv[1], sys.argv[2]
FPS, W, H = 30, 1600, 900
os.makedirs(OUT, exist_ok=True)
n = 0
last = None

CURSOR = """
(() => {
  if (document.getElementById('rec-cursor')) return;
  const c = document.createElement('div'); c.id = 'rec-cursor';
  c.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M4 2 L4 19 L8.6 14.9 L11.6 21.6 L14.6 20.3 L11.7 13.7 L18 13.7 Z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  c.style.cssText = 'position:fixed;left:0;top:0;width:30px;height:30px;z-index:2147483647;pointer-events:none;transform-origin:4px 2px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))';
  const r = document.createElement('div'); r.id = 'rec-ripple';
  r.style.cssText = 'position:fixed;left:0;top:0;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:3px solid #e8590c;z-index:2147483646;pointer-events:none;opacity:0';
  document.body.append(r, c);
})()
"""


def ease(t):
    return 4 * t * t * t if t < 0.5 else 1 - (-2 * t + 2) ** 3 / 2


class Rec:
    def __init__(self, page):
        self.p = page
        self.x, self.y = W * 0.55, H * 0.5

    def shot(self):
        global n, last
        path = f"{OUT}/f{n:05d}.jpg"
        self.p.screenshot(path=path, type="jpeg", quality=92)
        last = path
        n += 1

    def hold(self, sec):
        global n
        for _ in range(int(sec * FPS)):
            shutil.copyfile(last, f"{OUT}/f{n:05d}.jpg")
            n += 1

    def cursor(self, x, y, press=1.0, ripple=None):
        rip = "r.style.opacity = 0;" if ripple is None else f"r.style.opacity = {1 - ripple}; r.style.transform = 'translate({x}px,{y}px) scale({0.3 + ripple})';"
        self.p.evaluate(f"""(() => {{
          const c = document.getElementById('rec-cursor'); c.style.transform = 'translate({x - 4}px,{y - 2}px) scale({press})';
          const r = document.getElementById('rec-ripple'); {rip}
        }})()""")

    def move(self, x, y, sec=0.7):
        fx, fy = self.x, self.y
        k = max(1, int(sec * FPS))
        for i in range(1, k + 1):
            t = ease(i / k)
            cx, cy = fx + (x - fx) * t, fy + (y - fy) * t
            self.cursor(cx, cy)
            self.p.mouse.move(cx, cy)
            self.shot()
        self.x, self.y = x, y

    def scroll_to(self, target, sec=0.8):
        start = self.p.evaluate("scrollY")
        target = max(0, min(target, self.p.evaluate("document.documentElement.scrollHeight - innerHeight")))
        k = max(1, int(sec * FPS))
        for i in range(1, k + 1):
            self.p.evaluate(f"scrollTo(0, {start + (target - start) * ease(i / k)})")
            self.shot()

    def center(self, sel, nth=0):
        loc = self.p.locator(sel).nth(nth)
        box = loc.bounding_box()
        if box["y"] < 70 or box["y"] + box["height"] > H - 60:
            self.scroll_to(self.p.evaluate("scrollY") + box["y"] + box["height"] / 2 - H * 0.45)
            box = loc.bounding_box()
        return loc, box["x"] + box["width"] / 2, box["y"] + box["height"] / 2

    def click(self, sel, nth=0, sec=0.7, after=0.35):
        loc, x, y = self.center(sel, nth)
        self.move(x, y, sec)
        for i in range(5):
            self.cursor(x, y, 0.85, i / 8)
            self.shot()
        loc.click()
        self.p.wait_for_timeout(120)
        self.p.evaluate(CURSOR)
        for i in range(5, 9):
            self.cursor(x, y, 1.0, i / 8)
            self.shot()
        self.cursor(x, y)
        self.shot()
        self.hold(after)

    def hover(self, sel, nth=0, sec=0.7, after=1.0):
        loc, x, y = self.center(sel, nth)
        self.move(x, y, sec)
        self.hold(after)

    def type(self, sel, text, per=0.06, nth=0):
        loc, x, y = self.center(sel, nth)
        self.move(x, y, 0.5)
        loc.click()
        self.p.keyboard.press("Control+A")
        self.p.keyboard.press("Delete")
        for ch in text:
            self.p.keyboard.insert_text(ch)
            self.shot()
            self.hold(max(0, per - 1 / FPS))

    def go(self, route, fade=0.35):
        """A cut to another page, with a short cross-fade."""
        global n
        a = Image.open(last).convert("RGB")
        self.p.evaluate(f"location.hash = '#/{route}'")
        self.p.wait_for_timeout(250)
        self.p.evaluate("scrollTo(0, 0)")
        self.p.evaluate(CURSOR)
        self.cursor(self.x, self.y)
        tmp = f"{OUT}/_next.jpg"
        self.p.screenshot(path=tmp, type="jpeg", quality=92)
        b = Image.open(tmp).convert("RGB")
        k = int(fade * FPS)
        for i in range(1, k + 1):
            Image.blend(a, b, i / k).save(f"{OUT}/f{n:05d}.jpg", quality=92)
            n += 1
        os.remove(tmp)
        self.shot()


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page(viewport={"width": W, "height": H})
    page.goto(URL + "#/SignIn")
    page.wait_for_timeout(800)
    page.evaluate("document.fonts.ready")
    page.evaluate(CURSOR)
    r = Rec(page)
    r.cursor(r.x, r.y)
    r.shot(); r.hold(1.0)

    # Sara signs up as a creator, and accepts the terms herself
    r.type("#n", "سارة الحربي", 0.07)
    r.type("#e", "sara@example.com", 0.035)
    r.type("#p", "Aflami-2026", 0.03)
    r.click("input[type=checkbox]", 0, after=0.3)
    r.click("a[href='#/AccountType']")
    r.click("label.af-choice", 0, after=0.4)
    r.click("a.af-btn[href='#/Projects']", after=1.6)

    # She creates the project for her film
    r.click("a[href='#/NewProject']", after=0.6)
    r.type("#t", "ظل النخلة", 0.08)
    r.hold(0.4)
    r.click("a.af-btn--primary[href='#/Overview']", after=2.4)

    # She opens a casting call with a public link
    r.click("a[href='#/Applications']", 0, after=0.6)
    r.click("a[href='#/NewCall']", 0, after=1.0)
    r.click("a.af-btn--primary[href='#/CallPublic']", after=2.0)

    # A creator applies from the public page
    r.click("a[href='#/Apply']", 0, after=0.6)
    r.type("#msg", "مثّلت في مسرح الجامعة ثلاث سنوات، والدور قريب مني.", 0.045)
    r.click("form.af-panel button[type=submit]", after=2.0)

    # Back in Sara's project: she accepts, and the applicant joins the team
    r.go("Applications")
    r.hold(0.6)
    r.click("button:text-is('قبول')", 0, after=2.4)
    r.click("a[href='#/Team']", 0, after=0.3)
    r.hover("text=هند الأحمدي", 0, after=2.4)

    # Every task has one owner, found by film role
    r.click("a[href='#/Tasks']", 0, after=0.4)
    r.click("button:text-is('مهمة جديدة')", 0, after=2.0)

    # Publishing waits for the credits; she approves them
    r.click("a[href='#/FilmSettings']", 1, after=0.3)
    r.hover("button:text-is('نشر صفحة الفيلم')", 0, after=2.2)
    r.click("a[href='#/Credits']", 0, after=0.6)
    r.click("button:text-is('اعتماد الباقي')", 0, after=2.0)
    r.click("a[href='#/FilmCredits']", 0, after=0.8)

    # The public film page: Sara and Hind in the credits
    r.hover("a[href='#profile']", 0, sec=0.9, after=0.8)
    r.hover("text=هند الأحمدي", 0, sec=0.6, after=3.2)
    browser.close()
print("frames", n, "seconds", round(n / FPS, 1))
