import React, { useCallback, useEffect, useState } from "react";
import { NavProfileContent, PageTemplate, PwaInstallModal } from "components";
import { useAppContext } from "context";
import { useAuthorization, usePWAInstallPrompt } from "hooks";
import { NavLink, PageLinks } from "constant";
import { useNavigate } from "react-router-dom";
import MoreSectionPanel from "../components/MoreSectionPanel";
import { MORE_SECTION_CONFIGS, shouldUseNewMoreDesign } from "../constants/morePage";
import type { MoreSection, MoreSectionItem } from "../constants/morePage";

function MorePage() {
  const { userDetails } = useAppContext();
  const { canAccess } = useAuthorization();
  const navigate = useNavigate();
  const { promptInstall, canInstall, isInstalled } = usePWAInstallPrompt();
  const [selectedSectionKey, setSelectedSectionKey] = useState(MORE_SECTION_CONFIGS[0]?.key);
  const [isInstallModalOpen, setInstallModalOpen] = useState(false);

  const canShow = useCallback(
    (name: string) => {
      const item = NavLink.find((link) => link.name === name);
      if (!item?.canAccessBy) return true;
      return canAccess(item.canAccessBy);
    },
    [canAccess]
  );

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
    (item: MoreSectionItem) => {
      if (item.disabled) return;
      if (item.action === "install") {
        if (!isInstalled && canInstall) setInstallModalOpen(true);
        return;
      }
      if (item.path) {
        navigate(item.path);
      }
    },
    [canInstall, isInstalled, navigate]
  );

  const isNewDesignUser = shouldUseNewMoreDesign(userDetails?.userType);

  const sections: MoreSection[] = !isNewDesignUser
    ? []
    : MORE_SECTION_CONFIGS.map((section) => ({
        ...section,
        items: section.items
          .filter((item) => item.action === "install" || canShow(item.accessName || item.label))
          .map((item) =>
            item.action === "install" ? { ...item, disabled: isInstalled || !canInstall } : item
          ),
      })).filter((section) => section.items.length > 0);

  useEffect(() => {
    if (!sections.some((section) => section.key === selectedSectionKey) && sections[0]) {
      setSelectedSectionKey(sections[0].key);
    }
  }, [sections, selectedSectionKey]);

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
                  onClick={() => setSelectedSectionKey(section.key)}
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
