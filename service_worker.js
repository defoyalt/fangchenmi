const STORAGE_KEY = "blockedDomains";

function normalizeDomain(raw) {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const url = trimmed.includes("://") ? new URL(trimmed) : new URL("http://" + trimmed);
    return url.hostname.toLowerCase();
  } catch (e) {
    return null;
  }
}

function isMatch(hostname, domain) {
  if (!hostname || !domain) return false;
  return hostname === domain || hostname.endsWith("." + domain);
}

async function getBlockedDomains() {
  return new Promise((resolve) => {
    chrome.storage.sync.get({ [STORAGE_KEY]: [] }, (res) => {
      resolve(res[STORAGE_KEY] || []);
    });
  });
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message?.type === "checkUrl") {
    (async () => {
      const hostname = (() => {
        try {
          return new URL(message.url).hostname.toLowerCase();
        } catch (e) {
          return "";
        }
      })();
      const list = await getBlockedDomains();
      const needBlock = list.some((domain) => isMatch(hostname, domain));
      sendResponse({ needBlock, tabId: sender.tab?.id });
    })();
    return true;
  }

  if (message?.type === "closeMe" && typeof message.tabId === "number") {
    chrome.tabs.remove(message.tabId, () => {
      void chrome.runtime.lastError;
    });
  }
});
