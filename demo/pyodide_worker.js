/* Dedicated Web Worker running the pure-stdlib 《五代十国：乱世天命》 v1.0 engine via Pyodide.
 * Supports self-hosted ./pyodide/ first (zero CDN), then fast CDN mirrors automatically.
 */
"use strict";

let pyodide = null;
let pyDispatch = null;
let ready = false;
let bootError = null;
const pendingQueue = [];

const PYODIDE_SOURCES = [
  "./pyodide/",
  "https://cdn.jsdelivr.net/pyodide/v0.27.4/full/",
  "https://fastly.jsdelivr.net/pyodide/v0.27.4/full/",
  "https://gcore.jsdelivr.net/pyodide/v0.27.4/full/"
];

function emitStatus(stage, detail) {
  self.postMessage({ type: "status", stage, detail });
}

async function loadPyodideScript() {
  let lastErr = null;
  for (const base of PYODIDE_SOURCES) {
    try {
      const checkUrl = base + "pyodide.js";
      const res = await fetch(checkUrl, { method: "GET" });
      if (!res.ok) continue;
      emitStatus("pyodide_loading", "正在载入浏览器 Python 运行时...");
      importScripts(checkUrl);
      if (typeof self.loadPyodide === "function") {
        return await self.loadPyodide({ indexURL: base });
      }
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("无法加载 Pyodide 运行时（网络离线或 CDN 不可达）");
}

async function boot() {
  try {
    emitStatus("pyodide_fetch", "正在初始化浏览器内置 v1.0 权威引擎...");
    pyodide = await loadPyodideScript();

    emitStatus("bundle_fetch", "正在装载显德元年剧本与时代底盘...");
    const resp = await fetch("./theater_bundle.zip");
    if (!resp.ok) {
      throw new Error("无法加载 theater_bundle.zip (HTTP " + resp.status + ")");
    }
    const zipBytes = new Uint8Array(await resp.arrayBuffer());
    pyodide.FS.writeFile("/tmp/theater_bundle.zip", zipBytes);

    emitStatus("engine_init", "正在预热 41 军团规则与五国 AI...");
    pyodide.runPython(`
import os, sys, zipfile
os.makedirs("/wudai", exist_ok=True)
with zipfile.ZipFile("/tmp/theater_bundle.zip", "r") as zf:
    zf.extractall("/wudai")
if "/wudai/src" not in sys.path:
    sys.path.insert(0, "/wudai/src")
from theater import web_router, session as _s, era_context as _e
_s.load_scenario()
_e.load_era_grounding(954)
def _wudai_dispatch(method, path, body_json):
    st, txt = web_router.dispatch(method, path, body_json)
    return [int(st), str(txt)]
`);
    pyDispatch = pyodide.globals.get("_wudai_dispatch");
    ready = true;
    emitStatus("ready", "权威引擎就绪（41 军团 · 诸侯推演）");
    flushQueue();
  } catch (err) {
    bootError = String(err && err.message ? err.message : err);
    emitStatus("error", bootError);
    flushQueue();
  }
}

function handleRequest(msg) {
  const { id, method, path, body } = msg;
  if (bootError) {
    self.postMessage({
      type: "response",
      id,
      status: 503,
      body: JSON.stringify({ detail: "浏览器 Python 引擎启动失败：" + bootError })
    });
    return;
  }
  try {
    const pyRes = pyDispatch(method || "GET", path || "/", body || "");
    const arr = pyRes.toJs();
    if (typeof pyRes.destroy === "function") pyRes.destroy();
    self.postMessage({
      type: "response",
      id,
      status: Number(arr[0] || 200),
      body: String(arr[1] || "{}")
    });
  } catch (err) {
    self.postMessage({
      type: "response",
      id,
      status: 500,
      body: JSON.stringify({ detail: "Pyodide 执行异常：" + String(err) })
    });
  }
}

function flushQueue() {
  while (pendingQueue.length > 0) {
    handleRequest(pendingQueue.shift());
  }
}

self.onmessage = function (ev) {
  const msg = ev.data;
  if (!msg || msg.type !== "request") return;
  if (!ready && !bootError) {
    pendingQueue.push(msg);
  } else {
    handleRequest(msg);
  }
};

boot();
