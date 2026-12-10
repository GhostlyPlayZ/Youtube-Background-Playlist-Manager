let extensionWindowId;

chrome.action.onClicked.addListener(async () => {
  // Nếu cửa sổ đã mở thì focus lại, tránh mở trùng
  if (extensionWindowId !== undefined) {
    try {
      await chrome.windows.update(extensionWindowId, { focused: true });
      return;
    } catch {
      extensionWindowId = undefined;
    }
  }

  const width = 700;
  const height = 650;

  // Tính tọa độ chính giữa màn hình
  const currentWindow = await chrome.windows.getCurrent();
  const left = Math.round(
    (currentWindow.left ?? 0) + ((currentWindow.width ?? 1200) - width) / 2
  );
  const top = Math.round(
    (currentWindow.top ?? 0) + ((currentWindow.height ?? 800) - height) / 2
  );

  const createdWindow = await chrome.windows.create({
    url: chrome.runtime.getURL("index.html"),
    type: "popup",
    width,
    height,
    left,
    top,
  });

  extensionWindowId = createdWindow.id;
});

chrome.windows.onRemoved.addListener((windowId) => {
  if (windowId === extensionWindowId) {
    extensionWindowId = undefined;
  }
});