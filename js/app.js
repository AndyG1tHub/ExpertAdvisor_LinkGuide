/* 页面交互。教程文字请在 data/guide.js 中修改，样式请在 css/styles.css 中修改。 */
(() => {
  "use strict";

  // 01. 通用方法
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = id => document.getElementById(id);
  const config = window.MT_GUIDE;
  const storageKey = "wisuno-mt-guide-v1";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { /* 禁用本地存储时仍可使用。 */ }
  if (typeof saved !== "object" || Array.isArray(saved)) saved = {};

  // 02. 环境识别、分支选择与浏览位置
  function detectPlatform() {
    const ua = navigator.userAgent;
    if (/Mac/i.test(ua) && navigator.maxTouchPoints <= 1) return "macos";
    if (/Windows/i.test(ua)) return "windows";
    return null;
  }
  const detected = detectPlatform();
  const validPlatform = id => config.platforms.some(p => p.id === id);
  const params = new URLSearchParams(location.hash.slice(1));
  const state = {
    platform: validPlatform(params.get("system")) ? params.get("system") : validPlatform(saved.platform) ? saved.platform : detected || "windows",
    version: ["MT4", "MT5"].includes(params.get("mt")) ? params.get("mt") : ["MT4", "MT5"].includes(saved.version) ? saved.version : "MT4",
    chapter: config.chapters.some(c => c.id === params.get("chapter")) ? params.get("chapter") : config.chapters.some(c => c.id === saved.chapter) ? saved.chapter : "ea",
    index: 0,
    account: "live",
    positions: saved.positions && typeof saved.positions === "object" && !Array.isArray(saved.positions) ? saved.positions : {}
  };
  const branchKey = () => `${state.platform}.${state.version}.${state.chapter}`;
  const platformInfo = () => config.platforms.find(p => p.id === state.platform);
  function tutorial() {
    const chapter = config.tutorials[state.platform]?.[state.chapter];
    return chapter?.[state.version] || chapter?.["*"] || null;
  }
  function persist() {
    state.positions[branchKey()] = state.index;
    try { localStorage.setItem(storageKey, JSON.stringify({ platform: state.platform, version: state.version, chapter: state.chapter, positions: state.positions })); } catch { /* 当前会话仍保留浏览位置。 */ }
    const hash = new URLSearchParams({ ...(state.platform ? { system: state.platform } : {}), mt: state.version, chapter: state.chapter });
    try { history.replaceState(null, "", `#${hash}`); } catch { /* 部分本地文件浏览器不允许更新 URL。 */ }
  }
  function loadBranch() {
    const count = tutorial()?.steps?.length || 0;
    const position = Math.trunc(Number(state.positions[branchKey()])) || 0;
    state.index = Math.max(0, Math.min(position, Math.max(0, count - 1)));
    persist();
    render();
  }
  function choose(key, value) {
    if (state[key] === value) return;
    state[key] = value;
    loadBranch();
  }
  let toastTimer;
  function toast(message) {
    $("toast").textContent = message;
    $("toast").classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("visible"), 2500);
  }
  function focusInstruction() {
    const heading = $("instruction-panel").querySelector("h3");
    heading?.focus({ preventScroll: true });
    if ($("guide").getBoundingClientRect().top < 0) $("guide").scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
  }

  // 03. 页面环境与步骤导航
  function render() {
    $("platform-picker").innerHTML = config.platforms.map(p => `<button type="button" data-platform="${p.id}" class="${p.id === state.platform ? "active" : ""}" aria-pressed="${p.id === state.platform}">${escape(p.name)}${p.ready ? "" : "<small>待补充</small>"}</button>`).join("");
    $("version-picker").innerHTML = ["MT4", "MT5"].map(v => `<button type="button" data-version="${v}" class="${v === state.version ? "active" : ""}" aria-pressed="${v === state.version}">${v}</button>`).join("");
    $("chapter-nav").innerHTML = config.chapters.map(c => `<button type="button" class="chapter-button ${c.id === state.chapter ? "active" : ""}" data-chapter="${c.id}" aria-current="${c.id === state.chapter ? "page" : "false"}">${escape(c.title)}</button>`).join("");
    $("guide-title").textContent = config.chapters.find(c => c.id === state.chapter).title;
    $("route-label").textContent = `${platformInfo().name} · ${state.version}`;
    $("chapter-intro").textContent = tutorial()?.intro || "";
    $("chapter-intro").hidden = !tutorial()?.intro;
    renderGuide();
  }
  function renderGuide() {
    const t = tutorial();
    const isPending = !t?.steps?.length || t.pending === true;
    $("guide-layout").classList.toggle("is-pending", isPending);
    $("guide-layout").querySelector(".steps-panel").hidden = isPending;
    $("instruction-panel").classList.toggle("pending-panel", isPending);
    if (isPending) {
      renderPending(t);
      return;
    }
    $("step-list").innerHTML = t.steps.map((step, index) => `<li><button type="button" class="step-button ${index === state.index ? "active" : ""}" data-step="${index}" ${index === state.index ? 'aria-current="step"' : ""}><span class="step-number">${String(index + 1).padStart(2, "0")}</span><span>${escape(step.title)}</span></button></li>`).join("");
    renderInstruction(t);
  }
  function renderPending(t) {
    $("instruction-panel").innerHTML = `<h3 tabindex="-1">${escape(t?.title || `${platformInfo().name} 教程待补充`)}</h3><p>${escape(t?.description || "当前可查看 Windows 的完整操作步骤。")}</p><button class="button" type="button" data-platform="windows">查看 Windows 教程</button>`;
  }

  // 04. 图文正文。截图 id 按原稿编号解析，不重新命名。
  function screenshotMarkup(images = []) {
    return images.map(image => {
      const filename = window.MT_IMAGES?.[image.id];
      if (!filename) return `<figure class="screenshot"><div class="missing-image"><strong>截图待补充</strong><small>已预留 ${escape(image.id)} 的图片位置</small></div><figcaption><span>${escape(image.caption)}</span><code>${escape(image.id)}</code></figcaption></figure>`;
      const src = `assets/screenshots/${encodeURIComponent(filename)}`;
      return `<figure class="screenshot"><div class="screenshot-frame"><button type="button" class="screenshot-trigger" data-image="${escape(src)}" data-caption="${escape(image.caption)}" aria-label="放大截图 ${escape(image.id)}：${escape(image.caption)}"><img src="${escape(src)}" alt="${escape(image.caption)}" loading="eager"></button><div class="missing-image" hidden><strong>截图待补充</strong><small>已预留 ${escape(image.id)} 的图片位置</small></div></div><figcaption><span>${escape(image.caption)}</span><code>${escape(image.id)}</code></figcaption></figure>`;
    }).join("");
  }
  function hydrateImages() {
    $("instruction-panel").querySelectorAll(".screenshot-trigger img").forEach(img => {
      const fail = () => {
        img.closest("button").hidden = true;
        img.closest(".screenshot-frame").querySelector(".missing-image").hidden = false;
      };
      img.addEventListener("error", fail, { once: true });
      if (img.complete && img.naturalWidth === 0) fail();
    });
  }
  function renderInstruction(t) {
    const step = t.steps[state.index];
    const paragraphs = step.paragraphsByVersion?.[state.version] || step.paragraphs || [];
    const images = step.imagesByVersion?.[state.version] || step.images || [];
    const servers = step.serverByVersion?.[state.version];
    const server = servers?.[state.account];
    $("instruction-panel").innerHTML = `
      <h3 tabindex="-1">${escape(step.title)}</h3>
      <div class="instruction-copy">${paragraphs.map(p => `<p>${escape(p)}</p>`).join("")}${step.bullets ? `<ul>${step.bullets.map(b => `<li>${escape(b)}</li>`).join("")}</ul>` : ""}</div>
      ${step.path ? `<div class="path-block"><code>${escape(step.path)}</code></div>` : ""}
      ${step.accountSelector ? `<div class="account-picker">${servers.live !== servers.demo ? `<div class="segmented" role="group" aria-label="账户类型"><button type="button" data-account="live" class="${state.account === "live" ? "active" : ""}" aria-pressed="${state.account === "live"}">真实账户</button><button type="button" data-account="demo" class="${state.account === "demo" ? "active" : ""}" aria-pressed="${state.account === "demo"}">模拟账户</button></div>` : ""}<div class="server-value"><div><small>服务器名称</small><code id="server-name">${escape(server)}</code></div><button type="button" id="copy-server">复制</button></div></div>` : ""}
      ${step.tip ? `<div class="tip"><span>${escape(step.tip)}</span></div>` : ""}
      ${images.length ? `<div class="screenshots">${screenshotMarkup(images)}</div>` : ""}
      ${(step.help || []).map(help => `<details class="help-details"${help.open ? " open" : ""}><summary>${escape(help.title)}</summary><p>${escape(help.text)}</p>${help.images ? `<div class="screenshots">${screenshotMarkup(help.images)}</div>` : ""}</details>`).join("")}`;
    hydrateImages();
  }

  // 05. 事件入口
  document.addEventListener("click", async event => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.dataset.platform) choose("platform", target.dataset.platform);
    else if (target.dataset.version) choose("version", target.dataset.version);
    else if (target.dataset.chapter) choose("chapter", target.dataset.chapter);
    else if (target.dataset.step !== undefined) {
      state.index = Number(target.dataset.step); persist(); renderGuide(); focusInstruction();
    } else if (target.dataset.account) {
      state.account = target.dataset.account; renderInstruction(tutorial());
    } else if (target.dataset.image) {
      $("lightbox-image").src = target.dataset.image;
      $("lightbox-image").alt = target.dataset.caption;
      $("image-caption").textContent = target.dataset.caption;
      $("image-dialog").showModal();
    } else if (target.id === "image-close") $("image-dialog").close();
    else if (target.id === "copy-server") {
      const text = $("server-name").textContent;
      try { await navigator.clipboard.writeText(text); toast("已复制服务器名称"); }
      catch { const selection = window.getSelection(); const range = document.createRange(); range.selectNodeContents($("server-name")); selection.removeAllRanges(); selection.addRange(range); toast("已选中服务器名称，可手动复制"); }
    }
  });
  $("image-dialog").addEventListener("click", event => {
    const rect = $("image-dialog").getBoundingClientRect();
    if (event.target === $("image-dialog") && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) $("image-dialog").close();
  });
  loadBranch();
})();
