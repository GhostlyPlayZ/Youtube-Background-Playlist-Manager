chrome.runtime.onInstalled.addListener(() => {
  chrome.action.setPopup({ popup: "" });
});

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return;

  try {
    // 1. Trên mọi trang web thông thường -> mở cửa sổ nổi HTML/JS giữa màn hình (không tạo tab mới)
    await chrome.action.setPopup({ tabId: tab.id, popup: "" });
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"],
    });
  } catch {
    // 2. Trên trang nội bộ (New Tab, chrome://) -> mở khung HTML không viền ngay tại chỗ (không tạo tab mới)
    try {
      await chrome.action.setPopup({ tabId: tab.id, popup: "index.html?mode=popup" });
      await chrome.action.openPopup();
    } catch (err) {
      console.error("Không thể mở popup:", err);
    }
  }
});

// Khi tab chuyển sang trang web thường, đưa về lại chế độ cửa sổ nổi giữa màn hình
chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (changeInfo.url) {
    chrome.action.setPopup({ tabId, popup: "" }).catch(() => {});
  }
});