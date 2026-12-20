import { useState } from 'react';
import { Download, MoreVertical, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  // Hide once the app is already installed and launched in standalone mode
  if (isInstalled) {
    return null;
  }

  async function handleClick() {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`h-9 px-3.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
          isInstallable
            ? 'bg-[#53FC18] hover:bg-[#45DA12] text-[#080A0C]'
            : 'bg-[#14171A] hover:bg-[#1E2228] border border-[#53FC18]/45 text-[#53FC18]'
        }`}
        aria-label="Install Streamly app"
      >
        <Download className="w-3.5 h-3.5 stroke-[2.5]" />
        <span>Install</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-modal-title"
            className="w-full max-w-md rounded-2xl bg-[#14171A] border border-white/[0.12] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#53FC18]/15 border border-[#53FC18]/30 flex items-center justify-center text-[#53FC18] shrink-0">
                  <Smartphone className="w-5 h-5" />
                </span>
                <div>
                  <h3
                    id="install-modal-title"
                    className="font-display text-lg font-bold text-white leading-tight"
                  >
                    Install Streamly App
                  </h3>
                  <p className="text-xs text-[#9CA3AF]">
                    Add to your phone or desktop home screen
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#9CA3AF] hover:text-white hover:bg-white/[0.08] shrink-0"
                aria-label="Close install guide"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-5 space-y-3 text-sm text-[#D1D5DB] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#53FC18] mt-0.5">01</span>
                  <span>
                    Tap the{' '}
                    <strong className="text-white inline-flex items-center gap-1">
                      Share <Share className="w-3.5 h-3.5 inline" />
                    </strong>{' '}
                    button in Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#53FC18] mt-0.5">02</span>
                  <span>
                    Scroll down and tap{' '}
                    <strong className="text-white">Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-[#53FC18] mt-0.5">03</span>
                  <span>
                    Tap <strong className="text-white">Add</strong> to launch Streamly
                    like a normal app.
                  </span>
                </li>
              </ol>
            ) : (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl bg-[#0B0D0F] border border-white/[0.08] p-4 space-y-2.5">
                  <div className="text-xs font-semibold text-[#53FC18]">
                    Android (Chrome)
                  </div>
                  <ol className="space-y-2 text-sm text-[#D1D5DB] leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="font-mono text-xs text-[#9CA3AF] mt-0.5">1.</span>
                      <span>
                        Open the <strong className="text-white">published app URL</strong>{' '}
                        directly in Chrome (outside the AI Studio preview frame).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-mono text-xs text-[#9CA3AF] mt-0.5">2.</span>
                      <span>
                        Tap{' '}
                        <strong className="text-white inline-flex items-center gap-0.5">
                          <MoreVertical className="w-3.5 h-3.5 inline" /> Menu
                        </strong>{' '}
                        in the top-right corner of Chrome.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-mono text-xs text-[#9CA3AF] mt-0.5">3.</span>
                      <span>
                        Tap <strong className="text-white">Install app</strong> or{' '}
                        <strong className="text-white">Add to Home screen</strong>.
                      </span>
                    </li>
                  </ol>
                </div>

                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Note: The one-tap browser install popup only activates on the live
                  published HTTPS link (not inside the preview window).
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full h-10 rounded-full bg-[#53FC18] hover:bg-[#45DA12] text-[#080A0C] text-sm font-bold transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
