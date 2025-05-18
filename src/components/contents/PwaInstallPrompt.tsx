import React, { useState } from "react";
import { usePWAInstallPrompt } from "hooks";

function PwaInstallPrompt() {
  const { promptInstall, canInstall } = usePWAInstallPrompt();
  const [isOpen, setOpen] = useState(true);
  if (!canInstall || !isOpen) return <></>;
  return (
    <div className="fixed bottom-1 left-4 right-4 max-w-sm mx-auto bg-white border border-gray-200 shadow-xl rounded-xl p-4 flex justify-between items-start sm:items-center z-50">
      <div className="flex-1">
        <h2 className="text-base font-semibold text-gray-900 mb-1">
          Install Hyre App
        </h2>
        <p className="text-xs text-gray-600">
          Add Hyre to your home screen for a faster, full-screen experience.
        </p>
      </div>
      <div className="flex items-center gap-2 mt-2 sm:mt-0 ml-4">
        <button
          onClick={promptInstall}
          className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Install
        </button>
        <button
          onClick={() => setOpen(false)}
          className="text-gray-400 hover:text-gray-600 text-xl leading-none"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default PwaInstallPrompt;
