(() => {
  // game/src/publishedRooms.ts
  var targetPath = "/snowman/target.json";
  var tunnel = /^https:\/\/[a-z0-9-]{1,63}\.trycloudflare\.com$/;
  var pending;
  var cached;
  async function publishedRooms(refresh = false) {
    if (pending) return pending;
    if (!refresh && cached && cached.expires > Date.now()) return cached.urls;
    pending = (async () => {
      const res = await fetch(`${targetPath}?t=${Date.now()}`, { cache: "no-store", credentials: "omit", redirect: "error", signal: AbortSignal.timeout(2500) });
      if (!res.ok) return [];
      const j = await res.json();
      const sources = Array.isArray(j?.urls) ? [...j.urls, j.url] : [j?.url];
      const urls = [...new Set(sources.filter((s) => typeof s === "string" && tunnel.test(s)))].slice(0, 4);
      const jump = Math.floor(Math.random() * urls.length);
      const ordered = urls.slice(jump).concat(urls.slice(0, jump));
      if (ordered.length) cached = { expires: Date.now() + 5e3, urls: ordered };
      return ordered;
    })().catch(() => []).finally(() => {
      pending = void 0;
    });
    return pending;
  }

  // game/src/moveReporting.ts
  var enabled = true;
  var official = "https://hv6kyh.github.io";
  var markerKey = "snowman-town:move-marker-v1";
  var DAY = 864e5;
  function qa() {
    return new URLSearchParams(location.search).has("qa");
  }
  function isAttempt(value) {
    if (!value || typeof value !== "object") return false;
    const { id, at, qa: qa2 } = value;
    const age = Date.now() - at;
    return typeof id === "string" && /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id) && Number.isSafeInteger(at) && age >= 0 && age < DAY && typeof qa2 === "boolean";
  }
  async function moveStage(stage, attempt) {
    try {
      if (!enabled || !isAttempt(attempt)) return false;
      if (stage === "started" ? !/^https:\/\/[a-z0-9-]{1,63}\.trycloudflare\.com$/.test(location.origin) : location.origin !== official) return false;
      const body = JSON.stringify({ id: attempt.id, stage, ...attempt.qa || qa() ? { qa: true } : {} });
      const bases = stage === "started" ? [""] : await publishedRooms();
      for (const base of bases) {
        for (const wait of [0, 300, 900]) {
          if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
          try {
            const response = await fetch(`${base}/api/nickname-move`, {
              method: "POST",
              body,
              mode: "cors",
              credentials: "omit",
              referrerPolicy: "no-referrer",
              redirect: "error",
              keepalive: true,
              signal: AbortSignal.timeout(1600)
            });
            if (response.status === 204) return true;
            if (response.status !== 409) break;
          } catch {
            break;
          }
        }
      }
    } catch {
    }
    return false;
  }
  function markMoveSaved(key, attempt) {
    try {
      if (!enabled || !isAttempt(attempt)) return;
      localStorage.setItem(markerKey, JSON.stringify({ key, attempt: { ...attempt, qa: attempt.qa || qa() } }));
      void moveStage("saved", attempt);
    } catch {
    }
  }

  // pages-source/move-nickname.js
  void (async () => {
    const source = new URL(location.href).searchParams.get("from");
    const old = window.opener;
    if (!source || !/^https:\/\/[a-z0-9-]{1,63}\.trycloudflare\.com$/.test(source) || !old || window.top !== window) return;
    try {
      const res = await fetch(`/snowman/target.json?t=${Date.now()}`, { cache: "no-store", credentials: "omit", redirect: "error", signal: AbortSignal.timeout(3500) });
      if (!res.ok) return;
      const list = await res.json();
      if (list?.url !== source && !(Array.isArray(list?.urls) && list.urls.includes(source)) && !(Array.isArray(list?.legacyOrigins) && list.legacyOrigins.includes(source))) return;
    } catch {
      return;
    }
    const status = document.getElementById("status");
    const next = document.getElementById("continue");
    status.textContent = "\uC774 \uBE0C\uB77C\uC6B0\uC800\uC758 \uAE30\uC874 \uB2C9\uB124\uC784\uC744 \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694.";
    const keyName = "snowman-town:key";
    const nickName = "snowman-town:name";
    function save(key, name, attempt) {
      const previousKey = localStorage.getItem(keyName);
      const previousName = localStorage.getItem(nickName);
      if (previousKey !== null && previousKey !== key) return "conflict";
      if (previousKey === key && previousName?.trim()) return "saved";
      if (previousKey === null && previousName !== null && previousName !== name) return "conflict";
      localStorage.setItem(nickName, name);
      try {
        localStorage.setItem(keyName, key);
      } catch (error) {
        if (previousName === null) localStorage.removeItem(nickName);
        else localStorage.setItem(nickName, previousName);
        throw error;
      }
      try {
        if (localStorage.getItem(keyName) === key && localStorage.getItem(nickName) === name) markMoveSaved(key, attempt);
      } catch {
      }
      return "saved";
    }
    function finish(result) {
      clearTimeout(timeout);
      window.removeEventListener("message", receive);
      status.textContent = result === "saved" ? "\uC774 \uBE0C\uB77C\uC6B0\uC800\uC5D0 \uB2C9\uB124\uC784\uC744 \uC62E\uACBC\uC5B4\uC694." : result === "conflict" ? "\uC0C8 \uC8FC\uC18C\uC5D0 \uB2E4\uB978 \uAE30\uB85D\uC774 \uC788\uC5B4\uC694. \uB450 \uAE30\uB85D \uBAA8\uB450 \uADF8\uB300\uB85C \uB480\uC5B4\uC694." : "\uB2C9\uB124\uC784\uC744 \uC62E\uAE30\uC9C0 \uBABB\uD588\uC5B4\uC694. \uAE30\uC874 \uAC8C\uC784 \uC8FC\uC18C\uC5D0\uC11C \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.";
      next.hidden = result !== "saved";
      old.postMessage("snowman-move:" + result, source);
      window.opener = null;
    }
    async function receive(event) {
      const data = event.data;
      if (event.origin !== source || event.source !== old || data?.type !== "snowman-move:identity") return;
      clearTimeout(timeout);
      window.removeEventListener("message", receive);
      if (typeof data.key !== "string" || !/^(?:[0-7][0-9a-z]){18}$/.test(data.key) || typeof data.name !== "string" || !data.name.trim() || data.name.length > 8) return finish("failed");
      let result;
      try {
        result = navigator.locks ? await navigator.locks.request(keyName, () => save(data.key, data.name, data.attempt)) : save(data.key, data.name, data.attempt);
      } catch {
        result = "failed";
      }
      finish(result);
    }
    const timeout = setTimeout(() => finish("failed"), 12e3);
    window.addEventListener("message", receive);
    old.postMessage("snowman-move:ready", source);
  })();
})();
