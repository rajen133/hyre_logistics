import React, { useCallback, useEffect, useMemo, useState } from "react";
import { NavProfileContent, PageTemplate, PwaInstallModal } from "components";
import { useAppContext } from "context";
import { useAuthorization, usePWAInstallPrompt, useScreenSize } from "hooks";
import { PageLinks } from "constant";
import { QueryNames } from "interfaces";
import { useNavigate, useSearchParams } from "react-router-dom";
import MoreSectionPanel from "../components/MoreSectionPanel";
import { MORE_SECTION_CONFIGS, shouldUseNewMoreDesign } from "../constants/morePage";
import type { MoreSection, MoreSectionItem, MoreSectionKey } from "../constants/morePage";

function MorePage() {
  const {
    userDetails,
    handler: { confirmLogoutHandler },
  } = useAppContext();
  const { canAccessRequirement } = useAuthorization();
  const { promptInstall, canInstall, isInstalled } = usePWAInstallPrompt();
  const { isSmScreen } = useScreenSize();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isInstallModalOpen, setInstallModalOpen] = useState(false);
  const selectedSectionKey = searchParams.get(QueryNames.TAB) as MoreSectionKey | null;

  const handleInstallApp = useCallback(async () => {
    if (!canInstall) return;

    const result = await promptInstall();
    if (result?.outcome === "accepted") {
      localStorage.setItem("pwaPromptNever", "true");
    } else {
      localStorage.setItem("pwaPromptLater", Date.now().toString());
    }
  }, [canInstall, promptInstall]);

  const onItemClick = useCallback(
    (item: MoreSectionItem, sectionKey: MoreSectionKey) => {
      if (item.disabled) return;
      if (item.action === "install") {
        if (!isInstalled && canInstall) setInstallModalOpen(true);
        return;
      }
      if (item.action === "logout") {
        confirmLogoutHandler(userDetails?.userType);
        return;
      }
      if (item.path) {
        const [pathname, existingSearch = ""] = item.path.split("?");
        const nextQuery = new URLSearchParams(existingSearch);
        nextQuery.set(
          QueryNames.RETURN_URL,
          `${PageLinks.dashboard.more}?${QueryNames.TAB}=${sectionKey}`
        );

        navigate({
          pathname,
          search: `?${nextQuery.toString()}`,
        });
      }
    },
    [canInstall, confirmLogoutHandler, isInstalled, navigate, userDetails?.userType]
  );

  const isNewDesignUser = shouldUseNewMoreDesign(userDetails?.userType);

  const sections: MoreSection[] = useMemo(
    () =>
      !isNewDesignUser
        ? []
        : MORE_SECTION_CONFIGS.map((section) => ({
            ...section,
            items: section.items
              .filter((item) => {
                if (item.action === "install") return true;
                if (item.action === "logout") return isSmScreen;
                if (!item.accessRequirement) return true;
                return canAccessRequirement(item.accessRequirement);
              })
              .map((item) =>
                item.action === "install" ? { ...item, disabled: isInstalled || !canInstall } : item
              ),
          })).filter((section) => section.items.length > 0),
    [canAccessRequirement, canInstall, isInstalled, isNewDesignUser, isSmScreen]
  );

  useEffect(() => {
    if (!sections[0]) return;

    if (!selectedSectionKey || !sections.some((section) => section.key === selectedSectionKey)) {
      const nextSearchParams = new URLSearchParams(searchParams);
      nextSearchParams.set(QueryNames.TAB, sections[0].key);
      setSearchParams(nextSearchParams, { replace: true });
    }
  }, [searchParams, sections, selectedSectionKey, setSearchParams]);

  if (!isNewDesignUser || sections.length === 0) {
    return (
      <PageTemplate title={"More"} backLink={PageLinks.dashboard.list}>
        <NavProfileContent showMoreNavLink />
      </PageTemplate>
    );
  }

  const activeSection =
    sections.find((section) => section.key === selectedSectionKey) || sections[0];

  return (
    <PageTemplate title={"More"} backLink={PageLinks.dashboard.list}>
      <div className="flex h-full min-h-0 flex-col gap-5 lg:flex-row">
        <div className="flex flex-col gap-5 lg:hidden">
          <div className="rounded-[18px] border border-[#D6E1F5] bg-white px-[12px] py-[12px] shadow-[0px_18px_48px_rgba(148,163,184,0.10)]">
            <NavProfileContent profileOnly />
          </div>

          {sections.map((section) => (
            <div
              key={section.key}
              className="rounded-[18px] border border-[#D6E1F5] bg-white px-[12px] py-[12px] shadow-[0px_18px_48px_rgba(148,163,184,0.10)]"
            >
              <MoreSectionPanel section={section} onItemClick={onItemClick} />
            </div>
          ))}
        </div>

        <div className="hidden w-full shrink-0 flex-col lg:flex lg:w-[248px]">
          <div className="flex flex-col gap-4">
            {sections.map((section) => {
              const isActive = activeSection?.key === section.key;

              return (
                <button
                  key={section.key}
                  type="button"
                  onClick={() => {
                    const nextSearchParams = new URLSearchParams(searchParams);
                    nextSearchParams.set(QueryNames.TAB, section.key);
                    setSearchParams(nextSearchParams);
                  }}
                  className={`flex h-[60px] w-full items-center gap-4 rounded-[16px] border px-[16px] text-left transition-all ${
                    isActive
                      ? "border-[#C9DAFB] bg-[#F3F7FF] shadow-[0px_10px_30px_rgba(37,99,235,0.08)]"
                      : "border-[#E8EEF9] bg-white shadow-[0px_12px_30px_rgba(15,23,42,0.04)] hover:border-[#D7E4FA] hover:bg-[#F8FBFF] hover:shadow-[0px_10px_28px_rgba(37,99,235,0.06)]"
                  }`}
                >
                  <div
                    className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px]"
                    style={{
                      backgroundColor: isActive
                        ? section.iconBackgroundActive
                        : section.iconBackground,
                    }}
                  >
                    <section.icon className="h-[22px] w-[22px]" />
                  </div>
                  <span className="text-[16px] font-medium leading-[24px] text-[#111827]">
                    {section.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {activeSection && (
          <div className="hidden min-h-0 flex-1 rounded-[18px] border border-[#D6E1F5] bg-white px-[12px] py-[12px] shadow-[0px_18px_48px_rgba(148,163,184,0.10)] lg:block">
            <MoreSectionPanel section={activeSection} onItemClick={onItemClick} />
          </div>
        )}
      </div>

      {isInstallModalOpen && (
        <PwaInstallModal
          canInstall={canInstall}
          onInstall={handleInstallApp}
          onClose={() => setInstallModalOpen(false)}
        />
      )}
    </PageTemplate>
  );
}

export default MorePage;
