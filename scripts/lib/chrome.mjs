// Minimal headless-Chrome (CDP) runner for dev scripts. Set CHROME_PATH if Chrome isn't in the default spot.
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";

const DEFAULT_CHROME = {
  win32: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  linux: "google-chrome",
}[process.platform];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function withChrome(run) {
  const port = 9400 + Math.floor(Math.random() * 400);
  const profile = mkdtempSync(join(tmpdir(), "portfolio-cdp-"));
  const proc = spawn(process.env.CHROME_PATH ?? DEFAULT_CHROME, [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--no-default-browser-check",
    "about:blank",
  ]);
  // Chrome's launcher can hand off to another process, so killing proc.pid isn't enough:
  // ask the browser to close over CDP, then remove anything still using this temp profile.
  const close = async () => {
    try {
      const { webSocketDebuggerUrl } = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
      const browser = new WebSocket(webSocketDebuggerUrl);
      await new Promise((resolve, reject) => {
        browser.addEventListener("open", resolve);
        browser.addEventListener("error", reject);
      });
      browser.send(JSON.stringify({ id: 1, method: "Browser.close" }));
      await sleep(600);
    } catch {}
    if (process.platform === "win32") {
      const filter = `Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" | Where-Object { $_.CommandLine -like '*${basename(profile)}*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`;
      spawnSync("powershell", ["-NoProfile", "-Command", filter], { stdio: "ignore" });
    } else {
      proc.kill("SIGKILL");
    }
    try {
      rmSync(profile, { recursive: true, force: true });
    } catch {}
  };

  try {
    let page;
    for (let i = 0; i < 50 && !page; i++) {
      await sleep(200);
      try {
        const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
        page = targets.find((t) => t.type === "page");
      } catch {}
    }
    if (!page) throw new Error("Chrome did not start (set CHROME_PATH?)");

    const ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener("open", resolve);
      ws.addEventListener("error", reject);
    });
    let id = 0;
    const pending = new Map();
    const events = [];
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method) events.push(msg);
      pending.get(msg.id)?.(msg);
      pending.delete(msg.id);
    });
    const send = (method, params = {}) =>
      new Promise((resolve) => {
        const mid = ++id;
        pending.set(mid, resolve);
        ws.send(JSON.stringify({ id: mid, method, params }));
      });
    const evaluate = async (expression) => {
      const res = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
      if (res.result?.exceptionDetails) throw new Error(res.result.exceptionDetails.exception?.description);
      return res.result?.result?.value;
    };

    const result = await run({ evaluate, send, events });
    ws.close();
    return result;
  } finally {
    await close();
  }
}
