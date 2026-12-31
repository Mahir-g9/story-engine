const fs = require("fs"), path = require("path");
const { spawn } = require("child_process");
const puppeteer = require("puppeteer");
(async () => {
  const browser = await puppeteer.launch({ args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"], protocolTimeout:0 });
  fs.mkdirSync("out", { recursive:true });
  for (const f of fs.readdirSync("stories").filter(f => f.endsWith(".html"))) {
    const page = await browser.newPage();
    page.on("pageerror", e => console.log(e.message));
    await page.goto("file://"+path.resolve("stories", f));
    await page.waitForFunction("window.READY", { timeout:120000 });
    const total = Math.ceil(await page.evaluate("window.DURATION") * 30);
    const ff = spawn("ffmpeg", ["-y","-f","image2pipe","-framerate","30","-i","-","-c:v","libx264","-pix_fmt","yuv420p","out/"+f.replace(".html",".mp4")], { stdio:["pipe","ignore","inherit"] });
    for (let i = 0; i < total; i++) {
      const url = await page.evaluate(t => { window.seek(t); return document.querySelector("canvas").toDataURL("image/jpeg", 0.92); }, i/30);
      ff.stdin.write(Buffer.from(url.split(",")[1], "base64"));
    }
    ff.stdin.end();
    await new Promise((ok, no) => ff.on("close", c => c ? no(new Error("ffmpeg failed")) : ok()));
    await page.close();
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
