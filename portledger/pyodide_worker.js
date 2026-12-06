/* Dedicated Web Worker running pure-stdlib RuleForge PortLedger (《市舶司·刺桐海账》) via Pyodide v0.27.4.
 * On public hosts (GitHub Pages): tries fast global jsDelivr CDN first (3.5s probe timeout),
 * falling back seamlessly to self-hosted ../demo/pyodide/ and mirror CDNs.
 * On localhost/127.0.0.1: uses local ../demo/pyodide/ first for zero-network instant boot.
 */
"use strict";

let pyodide = null;
let pyDispatch = null;
let ready = false;
let bootError = null;
const pendingQueue = [];

const IS_LOCAL =
  typeof self.location === "object" &&
  (self.location.hostname === "127.0.0.1" || self.location.hostname === "localhost");

const PYODIDE_SOURCES = IS_LOCAL
  ? [
      "../demo/pyodide/",
      "./pyodide/",
      "https://cdn.jsdelivr.net/pyodide/v0.27.4/full/"
    ]
  : [
      "https://cdn.jsdelivr.net/pyodide/v0.27.4/full/",
      "../demo/pyodide/",
      "./pyodide/",
      "https://fastly.jsdelivr.net/pyodide/v0.27.4/full/",
      "https://gcore.jsdelivr.net/pyodide/v0.27.4/full/"
    ];

function emitStatus(stage, progress, detailEn, detailZh) {
  self.postMessage({ type: "status", stage, progress, detailEn, detailZh });
}

async function probeFetch(url, timeoutMs) {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(url, { method: "GET", signal: controller ? controller.signal : undefined });
    if (timer) clearTimeout(timer);
    return res.ok;
  } catch (_e) {
    if (timer) clearTimeout(timer);
    return false;
  }
}

async function loadPyodideRuntime() {
  let lastErr = null;
  for (const base of PYODIDE_SOURCES) {
    try {
      const checkUrl = base + "pyodide.js";
      const isRemote = base.startsWith("http");
      const ok = await probeFetch(checkUrl, isRemote ? 3500 : 8000);
      if (!ok) continue;
      emitStatus(
        "pyodide_loading",
        38,
        isRemote
          ? "Loading Pyodide v0.27.4 WASM from fast CDN..."
          : "Loading self-hosted Pyodide v0.27.4 WASM runtime...",
        isRemote
          ? "正在通过高速 CDN 载入 Pyodide v0.27.4 浏览器引擎..."
          : "正在载入本地自托管 Pyodide v0.27.4 浏览器引擎..."
      );
      importScripts(checkUrl);
      if (typeof self.loadPyodide === "function") {
        return await self.loadPyodide({ indexURL: base });
      }
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("Unable to load Pyodide runtime from CDN or self-hosted mirror.");
}

async function boot() {
  try {
    emitStatus(
      "pyodide_fetch",
      18,
      "Locating Pyodide v0.27.4 WebAssembly runtime...",
      "正在唤醒《市舶司·刺桐海账》零服务器 Python 清算引擎..."
    );
    pyodide = await loadPyodideRuntime();

    emitStatus(
      "bundle_fetch",
      66,
      "Loading PortLedger pure-stdlib double-entry maritime ledger & compiled laws...",
      "正在装载《诸蕃志》海路图谱内核与 RuleForge 编译法则包..."
    );
    const resp = await fetch("./py_bundle/portledger_bundle.zip?v=2");
    if (!resp.ok) {
      throw new Error("Failed to fetch portledger_bundle.zip (HTTP " + resp.status + ")");
    }
    const zipBytes = new Uint8Array(await resp.arrayBuffer());
    pyodide.FS.writeFile("/tmp/portledger_bundle.zip", zipBytes);

    emitStatus(
      "engine_init",
      86,
      "Initializing RuleForge core + PortLedger maritime clearing sandbox (M0 & M*)...",
      "正在初始化复式海贸清算沙箱（基线 M0 与演化版 M*）..."
    );
    pyodide.runPython(`
import json, os, sys, zipfile

os.makedirs("/portledger", exist_ok=True)
with zipfile.ZipFile("/tmp/portledger_bundle.zip", "r") as zf:
    zf.extractall("/portledger")

for p in ("/portledger/src", "/portledger"):
    if p not in sys.path:
        sys.path.insert(0, p)

os.chdir("/portledger")

from portledger import web_bridge
if hasattr(web_bridge, "configure_runtime"):
    web_bridge.configure_runtime(
        data_dir="/portledger/data/portledger",
        evolved_path="/portledger/data/portledger/evolved_mechanics_v1.json",
    )

def _port_dispatch(method, path, body_json):
    try:
        st, txt = web_bridge.dispatch(method, path, body_json)
        return [int(st), str(txt)]
    except Exception as exc:
        import traceback
        return [500, json.dumps({
            "ok": False,
            "error": str(exc),
            "traceback": traceback.format_exc()
        }, ensure_ascii=False)]
`);
    pyDispatch = pyodide.globals.get("_port_dispatch");
    ready = true;
    emitStatus(
      "ready",
      100,
      "Authoritative Python maritime ledger ready ($0/turn).",
      "权威 Python 复式账本内核就绪（$0/回合）。"
    );
    flushQueue();
  } catch (err) {
    bootError = String(err && err.message ? err.message : err);
    emitStatus("error", 100, "Engine boot failed: " + bootError, "引擎启动失败：" + bootError);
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
      body: JSON.stringify({ ok: false, detail: "Engine boot failed: " + bootError })
    });
    return;
  }
  try {
    const pyRes = pyDispatch(String(method || "GET"), String(path || "/"), String(body || ""));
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
      body: JSON.stringify({ ok: false, detail: "Pyodide dispatch error: " + String(err) })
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
