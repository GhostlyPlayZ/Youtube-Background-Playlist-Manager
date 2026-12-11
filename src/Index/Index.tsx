const Index = () => {
  const isPopupMode =
    new URLSearchParams(window.location.search).get("mode") === "popup";

  if (isPopupMode) {
    return (
      <div className="w-[700px] h-[580px] bg-[#0f172a] flex flex-col overflow-hidden select-none">
        <div className="h-[38px] bg-[#020617] text-[#f8fafc] flex items-center justify-between px-[14px] text-[13px] font-semibold border-b border-[#ffffff]/10 shrink-0">
          <span>YouTube Background Playlist Manager</span>
          <button
            type="button"
            onClick={() => window.close()}
            className="bg-transparent border-none text-[#94a3b8] hover:bg-[#ef4444] hover:text-[#ffffff] text-[15px] leading-none cursor-pointer px-[8px] py-[5px] rounded-[6px] transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 p-4 flex flex-col items-center justify-center gap-4 overflow-hidden">
          <p className="text-[#ffffff] text-center text-4xl font-medium">
            Kết nối thành công
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[100vw] h-[100vh] p-[2vh] bg-[#0f172a] flex flex-col items-center justify-center gap-[2vh] overflow-hidden">
      <p className="text-[#ffffff] text-center text-[7vh] font-medium">
        Kết nối thành công
      </p>
    </div>
  );
};

export default Index;