import { useCallback, useEffect, useSyncExternalStore } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let canInstallGlobal = false;
let isInstalledGlobal = false;
let initialized = false;
const subscribers = new Set<() => void>();

const isStandaloneMode = () => {
  if (typeof window === "undefined") return false;
  const isIosStandalone = Boolean(
    (window.navigator as Navigator & { standalone?: boolean }).standalone
  );
  return window.matchMedia("(display-mode: standalone)").matches || isIosStandalone;
};

const notifySubscribers = () => {
  subscribers.forEach((handler) => handler());
};

export const initializePWAInstallPromptListener = () => {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  isInstalledGlobal = isStandaloneMode();
  if (isInstalledGlobal) {
    canInstallGlobal = false;
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    if (isInstalledGlobal) return;
    const beforeInstallEvent = event as BeforeInstallPromptEvent;
    beforeInstallEvent.preventDefault();
    deferredPrompt = beforeInstallEvent;
    canInstallGlobal = true;
    notifySubscribers();
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    canInstallGlobal = false;
    isInstalledGlobal = true;
    notifySubscribers();
  });

  const displayModeQuery = window.matchMedia("(display-mode: standalone)");
  const onDisplayModeChange = () => {
    isInstalledGlobal = isStandaloneMode();
    if (isInstalledGlobal) {
      deferredPrompt = null;
      canInstallGlobal = false;
    }
    notifySubscribers();
  };
  displayModeQuery.addEventListener("change", onDisplayModeChange);
};

const subscribe = (onStoreChange: () => void) => {
  subscribers.add(onStoreChange);
  return () => subscribers.delete(onStoreChange);
};

const getCanInstallSnapshot = () => canInstallGlobal;
const getIsInstalledSnapshot = () => isInstalledGlobal;
const getServerSnapshot = () => false;

const usePWAInstallPrompt = () => {
  const canInstall = useSyncExternalStore(subscribe, getCanInstallSnapshot, getServerSnapshot);
  const isInstalled = useSyncExternalStore(subscribe, getIsInstalledSnapshot, getServerSnapshot);

  useEffect(() => {
    initializePWAInstallPromptListener();
  }, []);

  const promptInstall = useCallback(async () => {
    if (!deferredPrompt) return null;

    await deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;

    deferredPrompt = null;
    canInstallGlobal = false;
    notifySubscribers();

    return result;
  }, []);

  return { canInstall, isInstalled, promptInstall };
};

export default usePWAInstallPrompt;
