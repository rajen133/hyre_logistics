import React, { useEffect, useState } from "react";
import { usePWAInstallPrompt } from "hooks";
import LogoImage from "assets/logo.jpg";

const PROMPT_LATER_TIMEOUT = 24 * 60 * 60 * 1000; // 24 hours

function PwaInstallPrompt() {
  const { promptInstall, canInstall } = usePWAInstallPrompt();
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    const never = localStorage.getItem("pwaPromptNever");
    const later = localStorage.getItem("pwaPromptLater");

    if (never) return;

    if (later && Date.now() - Number(later) < PROMPT_LATER_TIMEOUT) return;

    if (canInstall) {
      const timer = setTimeout(() => {
        setOpen(true);
      }, 2000); // delay to feel native
      return () => clearTimeout(timer);
    }
  }, [canInstall]);

  const handleInstall = async () => {
    const result = await promptInstall();

    if (result?.outcome === "accepted") {
      localStorage.setItem("pwaPromptNever", "true"); // User installed → never show again
    } else {
      // Don't mark as "never" — ask again later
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

  if (!canInstall || !isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 max-w-sm w-full sm:w-auto bg-white shadow-xl rounded-xl p-4 z-50 flex items-start sm:items-center gap-4 border border-gray-200 animate-slide-up transition-all">
      <div className="flex-shrink-0">
        <img
          src={LogoImage}
          alt="Hyre Icon"
          className="w-10 h-10 rounded-md object-cover"
        />
      </div>
      <div className="flex-1">
        <h2 className="font-semibold text-sm text-gray-900">
          Install Hyre App
        </h2>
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
        <button
          onClick={handleNever}
          className="text-red-500 text-xs hover:underline"
        >
          Never
        </button>
      </div>
    </div>
  );
}

export default PwaInstallPrompt;
