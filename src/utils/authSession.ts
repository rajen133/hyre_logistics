const SESSION_EXPIRED_EVENT = "hyre:session-expired";

export interface SessionExpiredDetail {
  message?: string;
}

export const dispatchSessionExpired = (detail?: SessionExpiredDetail): void => {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new CustomEvent<SessionExpiredDetail>(SESSION_EXPIRED_EVENT, { detail }));
};

export const addSessionExpiredListener = (
  listener: (detail?: SessionExpiredDetail) => void
): (() => void) => {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handler = (event: Event) => {
    const customEvent = event as CustomEvent<SessionExpiredDetail>;
    listener(customEvent.detail);
  };

  window.addEventListener(SESSION_EXPIRED_EVENT, handler);

  return () => {
    window.removeEventListener(SESSION_EXPIRED_EVENT, handler);
  };
};
