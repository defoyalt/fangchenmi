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

function loadDomains() {
  chrome.storage.sync.get({ [STORAGE_KEY]: [] }, (res) => {
    const list = res[STORAGE_KEY] || [];
    const textarea = document.getElementById("domains");
    textarea.value = list.join("\n");
  });
}

function saveDomains() {
  const raw = document.getElementById("domains").value.split("\n");
  const domains = [];
  raw.forEach((line) => {
    const d = normalizeDomain(line);
    if (d && !domains.includes(d)) {
      domains.push(d);
    }
  });
  chrome.storage.sync.set({ [STORAGE_KEY]: domains }, () => {
    const status = document.getElementById("status");
    status.textContent = "已保存，立即生效";
    setTimeout(() => {
      status.textContent = "";
    }, 2000);
  });
}

document.getElementById("saveBtn").addEventListener("click", saveDomains);
document.addEventListener("DOMContentLoaded", loadDomains);
