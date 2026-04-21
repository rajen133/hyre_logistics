const RETURN_URL_BASE = "https://hyre.local";

export const getSanitizedReturnUrl = (value?: string | null): string | null => {
  if (!value) return null;

  try {
    const parsed = new URL(value, RETURN_URL_BASE);
    if (parsed.origin !== RETURN_URL_BASE) return null;

    const normalized = `${parsed.pathname}${parsed.search}${parsed.hash}`;
    const isAuthSurface =
      parsed.pathname === "/" ||
      parsed.pathname.startsWith("/auth/") ||
      parsed.pathname.startsWith("/login");

    return normalized.startsWith("/") && !isAuthSurface ? normalized : null;
  } catch {
    return null;
  }
};
