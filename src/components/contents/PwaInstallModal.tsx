import React, { useState } from "react";
import { MyButton, MyModal } from "components";
import LogoImage from "assets/logo.jpg";

interface IProps {
  canInstall: boolean;
  onInstall: () => Promise<void>;
  onClose: () => void;
}

function PwaInstallModal({ canInstall, onInstall, onClose }: IProps) {
  const [isInstalling, setInstalling] = useState(false);

  const handleInstall = async () => {
    if (!canInstall || isInstalling) return;
    try {
      setInstalling(true);
      await onInstall();
      onClose();
    } finally {
      setInstalling(false);
    }
  };

  return (
    <MyModal width={560} onCancel={onClose}>
      <div className="pt-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-4">
            <img
              src={LogoImage}
              alt="Hyre App"
              className="h-14 w-14 rounded-2xl object-cover shadow-sm"
            />
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Install Hyre App</h2>
              <p className="text-sm text-slate-600">Faster access and app-like experience</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Feature title="Quick launch" subtitle="Open from home screen or dock" />
            <Feature title="Focused UI" subtitle="Standalone app window experience" />
            <Feature title="Reliable updates" subtitle="Always on latest release" />
          </div>

          {!canInstall && (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
              Install is not available yet in this tab. If needed, use browser menu:
              <span className="font-medium"> Install Hyre App</span>.
            </div>
          )}

          <div className="mt-6 flex items-center justify-end gap-2">
            <MyButton name="Cancel" variant="outlined" onClick={onClose} />
            <MyButton
              name={isInstalling ? "Opening..." : "Install"}
              color="blue"
              onClick={handleInstall}
              disabled={!canInstall || isInstalling}
            />
          </div>
        </div>
      </div>
    </MyModal>
  );
}

function Feature({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div className="text-sm font-medium text-slate-900">{title}</div>
      <div className="mt-1 text-xs text-slate-600">{subtitle}</div>
    </div>
  );
}

export default PwaInstallModal;
