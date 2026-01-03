let overlayActive = false;
let currentTabId = null;

function createOverlay() {
  if (overlayActive) return;
  overlayActive = true;

  const overlay = document.createElement("div");
  overlay.id = "no-lazy-overlay";
  overlay.innerHTML = `
    <div class="no-lazy-title">禁止偷懒</div>
    <div class="no-lazy-countdown">倒计时 30 秒：30</div>
  `;
  document.documentElement.appendChild(overlay);

  const html = document.documentElement;
  const body = document.body;
  const prevHtmlOverflow = html.style.overflow;
  const prevBodyOverflow = body.style.overflow;
  html.style.overflow = "hidden";
  body.style.overflow = "hidden";

  let remaining = 30;
  const countdownEl = overlay.querySelector(".no-lazy-countdown");
  if (countdownEl) countdownEl.textContent = `倒计时 30 秒：${remaining}`;

  const timer = setInterval(() => {
    remaining -= 1;
    if (countdownEl) countdownEl.textContent = `倒计时 30 秒：${remaining}`;
    if (remaining <= 0) {
      clearInterval(timer);
      chrome.runtime.sendMessage({ type: "closeMe", tabId: currentTabId });
    }
  }, 1000);

  overlay.addEventListener("DOMNodeRemoved", () => {
    html.style.overflow = prevHtmlOverflow;
    body.style.overflow = prevBodyOverflow;
  });
}

(function init() {
  chrome.runtime.sendMessage({ type: "checkUrl", url: location.href }, (resp) => {
    if (!resp || !resp.needBlock) return;
    currentTabId = resp.tabId;
    createOverlay();
  });
})();
