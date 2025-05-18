import { useEffect, useState } from "react";

const usePWAInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault(); // Stop the automatic prompt
      setDeferredPrompt(e);
      setCanInstall(true);
    };

    window.addEventListener("beforeinstallprompt", handler as EventListener);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handler as EventListener,
      );
    };
  }, []);

  const promptInstall = async () => {
    if (!deferredPrompt) return null;

    deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;

    setDeferredPrompt(null); // Clear prompt reference
    setCanInstall(false);    // Hide install options

    return result; //Return userChoice object
  };

  return { canInstall, promptInstall };
};

export default usePWAInstallPrompt;
