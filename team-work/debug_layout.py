from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe', headless=True)
    page = browser.new_page(viewport={"width":1280,"height":900})
    page.goto("http://localhost:5175", wait_until="networkidle")
    # evaluate bounding boxes of catalog grid children
    info = page.evaluate("""() => {
      const grid = document.querySelector('[data-menu]');
      if(!grid) return {error:'no grid'};
      return {
        gridRect: grid.getBoundingClientRect(),
        children: Array.from(grid.children).map((c,i)=>({
          i, cls: c.className, rect: c.getBoundingClientRect(), img: c.querySelector('img')?.src
        }))
      };
    }""")
    import json
    print(json.dumps(info, indent=2)[:4000])
    page.screenshot(path="team-work/public/full.png", full_page=True)
    browser.close()
