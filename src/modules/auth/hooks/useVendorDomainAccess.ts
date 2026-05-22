import { useEffect, useMemo, useState } from "react";

import { ApiUrl } from "constant";
import type {
  AuthModeResolution,
  VendorDomainLookupResponse,
  VendorDomainSession,
} from "interfaces";
import { Api } from "services";
import { clearVendorDomainSession, resolveVendorDomainSession } from "utils";

type UseVendorDomainAccessResult = {
  domainContext: AuthModeResolution["context"];
  invalidVendorDomain: boolean;
  isVendorDomainLoading: boolean;
  shouldBlockAuthSurface: boolean;
  shouldShowNotFound: boolean;
  vendorDomainDetail: VendorDomainSession | null;
};

const getOptionalString = (value: unknown): string | undefined =>
  typeof value === "string" ? value : undefined;

const normalizeVendorDomainLookupResponse = (payload: unknown): VendorDomainLookupResponse => {
  const data =
    typeof payload === "object" && payload !== null
      ? (payload as Record<string, unknown>)
      : ({} as Record<string, unknown>);

  return {
    exists: typeof data.exists === "boolean" ? data.exists : Boolean(data.exists),
    loginSpace: getOptionalString(data.loginSpace),
    vendorId: getOptionalString(data.vendorId),
    vendorName: getOptionalString(data.vendorName),
    vendorLogo: getOptionalString(data.vendorLogo),
  };
};

export const useVendorDomainAccess = (
  authMode: AuthModeResolution
): UseVendorDomainAccessResult => {
  const { getApi } = useMemo(() => Api(), []);
  const domainContext = authMode.context;
  const [vendorDomainDetail, setVendorDomainDetail] = useState<VendorDomainSession | null>(null);
  const [invalidVendorDomain, setInvalidVendorDomain] = useState(false);
  const [isVendorDomainLoading, setVendorDomainLoading] = useState(domainContext.mode === "vendor");
  const shouldBlockAuthSurface = authMode.isInvalidHost;

  useEffect(() => {
    let alive = true;

    const applyState = (state: {
      detail: VendorDomainSession | null;
      invalid: boolean;
      loading: boolean;
    }) => {
      if (!alive) return;
      setVendorDomainDetail(state.detail);
      setInvalidVendorDomain(state.invalid);
      setVendorDomainLoading(state.loading);
    };

    if (domainContext.mode !== "vendor") {
      clearVendorDomainSession();
      applyState({ detail: null, invalid: false, loading: false });
      return () => {
        alive = false;
      };
    }

    if (!domainContext.slug) {
      clearVendorDomainSession();
      applyState({ detail: null, invalid: true, loading: false });
      return () => {
        alive = false;
      };
    }

    applyState({ detail: null, invalid: false, loading: true });

    void (async () => {
      try {
        const resolved = await resolveVendorDomainSession(authMode, async (slug) => {
          const res = await getApi(ApiUrl.vendor.get_validateSlug(slug));
          return normalizeVendorDomainLookupResponse(res?.data);
        });

        applyState({
          detail: resolved.detail,
          invalid: resolved.invalid,
          loading: false,
        });
      } catch {
        clearVendorDomainSession();
        applyState({ detail: null, invalid: true, loading: false });
      }
    })();

    return () => {
      alive = false;
    };
  }, [authMode, domainContext.mode, domainContext.slug, getApi]);

  return {
    domainContext,
    invalidVendorDomain,
    isVendorDomainLoading,
    shouldBlockAuthSurface,
    shouldShowNotFound: shouldBlockAuthSurface || invalidVendorDomain,
    vendorDomainDetail,
  };
};
