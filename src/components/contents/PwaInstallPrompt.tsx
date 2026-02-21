import React, { useEffect, useState } from "react";
import { usePWAInstallPrompt } from "hooks";
import LogoImage from "assets/logo.jpg";

const PROMPT_LATER_TIMEOUT = 24 * 60 * 60 * 1000; // 24 hours
const PROMPT_DELAY_MS = 2000;

function PwaInstallPrompt() {
  const { promptInstall, canInstall } = usePWAInstallPrompt();
  const [isOpen, setOpen] = useState(false);
  const [canShowPrompt, setCanShowPrompt] = useState(false);

  useEffect(() => {
    const never = localStorage.getItem("pwaPromptNever");
    const later = localStorage.getItem("pwaPromptLater");

    if (never) return;
    if (later && Date.now() - Number(later) < PROMPT_LATER_TIMEOUT) return;
    if (!canInstall) return;

    setCanShowPrompt(true);
    const timer = window.setTimeout(() => setOpen(true), PROMPT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [canInstall]);

  const handleInstall = async () => {
    const result = await promptInstall();

    if (result?.outcome === "accepted") {
      localStorage.setItem("pwaPromptNever", "true");
    } else {
      localStorage.setItem("pwaPromptLater", Date.now().toString());
    }
    setOpen(false);
  };

  const handleLater = () => {
    localStorage.setItem("pwaPromptLater", Date.now().toString());
    setOpen(false);
  };

  const handleNever = () => {
    localStorage.setItem("pwaPromptNever", "true");
    setOpen(false);
  };

  if (!canInstall || !canShowPrompt) return null;

  if (!isOpen) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-4 sm:right-5 z-50 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg transition"
      >
        Install App
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-4 sm:right-5 max-w-sm w-[calc(100vw-1.5rem)] sm:w-auto bg-white shadow-xl rounded-xl p-4 z-50 flex items-start sm:items-center gap-4 border border-gray-200 animate-slide-up transition-all">
      <div className="flex-shrink-0">
        <img src={LogoImage} alt="Hyre Icon" className="w-10 h-10 rounded-md object-cover" />
      </div>
      <div className="flex-1">
        <h2 className="font-semibold text-sm text-gray-900">Install Hyre App</h2>
        <p className="text-xs text-gray-600">
          Add Hyre to your home screen for a faster, full-screen experience.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 mt-2 sm:mt-0">
        <button
          onClick={handleInstall}
          className="bg-blue-600 text-white text-xs px-3 py-1 rounded-md hover:bg-blue-700 transition"
        >
          Install
        </button>
        <button
          onClick={handleLater}
          className="border border-gray-300 text-gray-700 text-xs px-3 py-1 rounded-md hover:bg-gray-100 transition"
        >
          Later
        </button>
        <button onClick={handleNever} className="text-red-500 text-xs hover:underline">
          Never
        </button>
      </div>
    </div>
  );
}

export default PwaInstallPrompt;
