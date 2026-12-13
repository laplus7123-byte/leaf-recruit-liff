/* LIFF ID は公開後に Developers で発行した値へ差し替え */
window.LEAF_LIFF_ID = window.LEAF_LIFF_ID || "2013153288-SiAuDa7x";

async function initLiff() {
  if (!window.LEAF_LIFF_ID || typeof liff === "undefined") return null;
  try {
    await liff.init({ liffId: window.LEAF_LIFF_ID });
    return liff;
  } catch (e) {
    console.warn("LIFF init skipped/failed", e);
    return null;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLiff();
});
