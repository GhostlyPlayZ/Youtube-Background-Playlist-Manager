(() => {
  const MODAL_ID = "yt-bg-playlist-floating-window";
  const existing = document.getElementById(MODAL_ID);

  // Bấm icon hoặc phím tắt lần nữa thì đóng cửa sổ
  if (existing) {
    existing.remove();
    return;
  }

  const WIDTH = 700;
  const HEIGHT = 650;
  const HEADER_HEIGHT = 38;

  const container = document.createElement("div");
  container.id = MODAL_ID;
  Object.assign(container.style, {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: `${WIDTH}px`,
    height: `${HEIGHT}px`,
    minWidth: `${WIDTH}px`,
    maxWidth: `${WIDTH}px`,
    minHeight: `${HEIGHT}px`,
    maxHeight: `${HEIGHT}px`,
    zIndex: "2147483647",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.7)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    backgroundColor: "#0f172a",
    display: "flex",
    flexDirection: "column",
    resize: "none",
  });

  const header = document.createElement("div");
  Object.assign(header.style, {
    height: `${HEADER_HEIGHT}px`,
    backgroundColor: "#020617",
    color: "#f8fafc",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 14px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    fontSize: "13px",
    fontWeight: "600",
    userSelect: "none",
    cursor: "grab",
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
    flexShrink: "0",
  });

  const title = document.createElement("span");
  title.textContent = "YouTube Background Playlist Manager";

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.textContent = "✕";
  Object.assign(closeBtn.style, {
    background: "transparent",
    border: "none",
    color: "#94a3b8",
    fontSize: "15px",
    lineHeight: "1",
    cursor: "pointer",
    padding: "5px 8px",
    borderRadius: "6px",
    transition: "background-color 0.15s, color 0.15s",
  });

  closeBtn.onmouseenter = () => {
    closeBtn.style.backgroundColor = "#ef4444";
    closeBtn.style.color = "#ffffff";
  };
  closeBtn.onmouseleave = () => {
    closeBtn.style.backgroundColor = "transparent";
    closeBtn.style.color = "#94a3b8";
  };

  const iframe = document.createElement("iframe");
  iframe.src = chrome.runtime.getURL("index.html");
  iframe.allow = "autoplay";
  Object.assign(iframe.style, {
    width: "100%",
    height: `${HEIGHT - HEADER_HEIGHT}px`,
    border: "none",
    display: "block",
    backgroundColor: "#0f172a",
  });

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  const onMouseDown = (e) => {
    if (e.target === closeBtn) return;
    isDragging = true;
    header.style.cursor = "grabbing";
    iframe.style.pointerEvents = "none";

    const rect = container.getBoundingClientRect();
    container.style.transform = "none";
    container.style.left = `${rect.left}px`;
    container.style.top = `${rect.top}px`;

    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    const maxLeft = window.innerWidth - WIDTH;
    const maxTop = window.innerHeight - HEIGHT;
    container.style.left = `${Math.max(0, Math.min(e.clientX - offsetX, maxLeft))}px`;
    container.style.top = `${Math.max(0, Math.min(e.clientY - offsetY, maxTop))}px`;
  };

  const onMouseUp = () => {
    if (!isDragging) return;
    isDragging = false;
    header.style.cursor = "grab";
    iframe.style.pointerEvents = "auto";
  };

  const closeModal = () => {
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
    container.remove();
  };

  closeBtn.onclick = closeModal;
  header.addEventListener("mousedown", onMouseDown);
  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);

  header.appendChild(title);
  header.appendChild(closeBtn);
  container.appendChild(header);
  container.appendChild(iframe);
  (document.body || document.documentElement).appendChild(container);
})();