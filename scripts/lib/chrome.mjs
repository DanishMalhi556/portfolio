// Minimal headless-Chrome (CDP) runner for dev scripts. Set CHROME_PATH if Chrome isn't in the default spot.
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const DEFAULT_CHROME = {
  win32: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  linux: "google-chrome",
}[process.platform];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function withChrome(run) {
  const port = 9400 + Math.floor(Math.random() * 400);
  const proc = spawn(process.env.CHROME_PATH ?? DEFAULT_CHROME, [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "portfolio-cdp-"))}`,
    "--no-first-run",
    "--no-default-browser-check",
    "about:blank",
  ]);
  const kill = () => {
    if (process.platform === "win32")
      spawnSync("taskkill", ["/PID", String(proc.pid), "/T", "/F"], { stdio: "ignore" });
    else proc.kill("SIGKILL");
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
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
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

    const result = await run({ evaluate });
    ws.close();
    return result;
  } finally {
    kill();
  }
}
