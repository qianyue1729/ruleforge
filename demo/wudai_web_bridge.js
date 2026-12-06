/* Main-thread bridge between Godot 4.7 Web (JavaScriptBridge) and pyodide_worker.js.
 * Exposes window.WudaiWebEngine with non-blocking request() / poll() / status().
 */
(function () {
  "use strict";

  const results = new Map();
  let state = { stage: "booting", detail: "正在唤醒权威战区引擎..." };
  let worker = null;

  function updateDomBadge() {
    const el = document.getElementById("pyodide-status");
    if (!el) return;
    el.textContent = state.detail || "";
    if (state.stage === "ready") {
      el.dataset.state = "ready";
    } else if (state.stage === "error") {
      el.dataset.state = "error";
    }
  }

  function initWorker() {
    try {
      worker = new Worker("./pyodide_worker.js");
      worker.onmessage = function (ev) {
        const msg = ev.data;
        if (!msg) return;
        if (msg.type === "status") {
          state = { stage: msg.stage, detail: msg.detail };
          updateDomBadge();
        } else if (msg.type === "response" && msg.id) {
          results.set(msg.id, JSON.stringify({
            done: true,
            status: msg.status,
            body: msg.body
          }));
        }
      };
      worker.onerror = function (err) {
        state = { stage: "error", detail: "引擎线程异常：" + (err.message || "Worker error") };
        updateDomBadge();
      };
    } catch (err) {
      state = { stage: "error", detail: "浏览器不支持 Web Worker：" + String(err) };
      updateDomBadge();
    }
  }

  window.WudaiWebEngine = {
    status: function () {
      return JSON.stringify(state);
    },
    request: function (id, method, path, bodyJson) {
      if (!worker) {
        results.set(id, JSON.stringify({
          done: true,
          status: 503,
          body: JSON.stringify({ detail: state.detail || "引擎未就绪" })
        }));
        return;
      }
      worker.postMessage({
        type: "request",
        id: String(id),
        method: String(method || "GET"),
        path: String(path || "/"),
        body: String(bodyJson || "")
      });
    },
    poll: function (id) {
      const key = String(id);
      if (!results.has(key)) return "";
      const out = results.get(key);
      results.delete(key);
      return out;
    }
  };

  // ---- BYOK LLM Browser Fetch & localStorage Bridge (Keys stay 100% in player's own browser) ----
  const llmResults = new Map();
  const LLM_STORAGE_KEY = "wudai_llm_cfg_v1";

  window.WudaiLLMBridge = {
    loadConfig: function () {
      try {
        return window.localStorage.getItem(LLM_STORAGE_KEY) || "";
      } catch (_e) {
        return "";
      }
    },
    saveConfig: function (jsonStr) {
      try {
        window.localStorage.setItem(LLM_STORAGE_KEY, String(jsonStr || ""));
        return true;
      } catch (_e) {
        return false;
      }
    },
    clearConfig: function () {
      try {
        window.localStorage.removeItem(LLM_STORAGE_KEY);
      } catch (_e) {}
    },
    chat: function (id, url, apiKey, bodyJson, timeoutMs) {
      const reqId = String(id);
      const ms = Math.max(5000, Number(timeoutMs || 18000));
      const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = controller ? setTimeout(() => controller.abort(), ms) : null;
      const headers = { "Content-Type": "application/json" };
      if (apiKey) headers["Authorization"] = "Bearer " + String(apiKey);
      fetch(String(url), {
        method: "POST",
        headers,
        body: String(bodyJson || "{}"),
        signal: controller ? controller.signal : undefined
      }).then(async (resp) => {
        if (timer) clearTimeout(timer);
        const text = await resp.text();
        llmResults.set(reqId, JSON.stringify({
          done: true, ok: resp.ok, status: resp.status, body: text, error: ""
        }));
      }).catch((err) => {
        if (timer) clearTimeout(timer);
        const raw = err && err.name === "AbortError"
          ? "请求超时（超过 " + Math.round(ms / 1000) + " 秒）"
          : String(err && err.message ? err.message : err);
        const hint = raw.includes("Failed to fetch") || raw.includes("NetworkError")
          ? "网络受阻或目标接口未开放浏览器跨域（CORS）；智谱 GLM / DeepSeek / OpenAI 官方接口均支持浏览器直连。"
          : raw;
        llmResults.set(reqId, JSON.stringify({
          done: true, ok: false, status: 0, body: "", error: hint
        }));
      });
    },
    poll: function (id) {
      const key = String(id);
      if (!llmResults.has(key)) return "";
      const out = llmResults.get(key);
      llmResults.delete(key);
      return out;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateDomBadge);
  }
  initWorker();
}());
