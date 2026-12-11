import { Download, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  onFallbackAction?: () => void;
}

export function PWAInstallButton({ onFallbackAction }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return onFallbackAction ? (
      <button
        type="button"
        onClick={onFallbackAction}
        className="whitespace-nowrap shrink-0 rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold tracking-wide text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        開啟聲光導覽
      </button>
    ) : null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-teal-700 px-4 py-2 text-xs font-semibold tracking-wide text-white transition hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        {isIOS ? <Smartphone className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
        <span>{isIOS ? '安裝 iOS App' : '安裝 App'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="w-full max-w-md border border-teal-950/15 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-teal-950/10 pb-3">
              <div>
                <p className="text-xs font-medium text-teal-700">離線應用程式安裝指南</p>
                <h3 id="pwa-guide-title" className="mt-1 text-lg font-semibold text-teal-950">
                  將「寶盈台新生技」安裝至桌面
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="關閉視窗"
                className="p-1 text-teal-950/60 transition hover:text-teal-950"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isIOS ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-teal-900">
                <p>1. 點擊 Safari 瀏覽器工具列的「分享」圖示。</p>
                <p>2. 向下滑動並選擇「加入主畫面」。</p>
                <p>3. 點擊右上角「新增」，即可在桌面以獨立全螢幕 App 模式開啟，並保留您匯入的原創配樂。</p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-teal-900">
                <p>1. 若您正在使用 Chrome / Edge 桌面或手機瀏覽器，請於新分頁開啟正式網站網址。</p>
                <p>2. 點擊網址列右側的「安裝應用程式」圖示，或瀏覽器選單中的「安裝寶盈台新生技」。</p>
                <p>3. 安裝完成後支援離線查閱 18 項生技食品與農畜水產資料，並自動保存您匯入的音樂檔案。</p>
              </div>
            )}

            <div className="mt-6 flex justify-end border-t border-teal-950/10 pt-4">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-full bg-teal-700 px-5 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
