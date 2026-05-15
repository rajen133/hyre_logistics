import React from "react";
import { getIconsHandler } from "utils";
import { AppIconType } from "interfaces";
import { MoreSection, MoreSectionItem } from "../constants/morePage";

type Props = {
  section: MoreSection;
  onItemClick: (item: MoreSectionItem, sectionKey: MoreSection["key"]) => void;
};

function MoreSectionPanel({ section, onItemClick }: Props) {
  const ChevronRight = getIconsHandler(AppIconType.RIGHT_ARROW);

  return (
    <div className="flex h-full min-h-0 flex-col rounded-[16px] bg-white lg:min-h-[520px]">
      <div className="rounded-[16px] bg-[#F3F7FF] px-[18px] py-[18px] shadow-[inset_0px_1px_0px_rgba(255,255,255,0.7)]">
        <div className="flex items-center gap-4">
          <div
            className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px]"
            style={{ backgroundColor: section.iconBackground }}
          >
            <section.icon className="h-[24px] w-[24px]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold leading-[26px] text-[#111827]">
              {section.label}
            </h2>
            <p className="text-[12px] font-normal leading-[18px] text-[#4B5563]">
              {section.items.length} features available
            </p>
          </div>
        </div>
      </div>

      <div className="mt-[10px] flex flex-col gap-[10px] lg:mt-[14px] lg:gap-[14px]">
        {section.items.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onItemClick(item, section.key)}
            disabled={item.disabled}
            className={`flex min-h-[64px] items-center justify-between rounded-[16px] border px-[14px] py-[14px] text-left shadow-[0px_12px_30px_rgba(15,23,42,0.04)] transition-all ${
              item.disabled
                ? "cursor-not-allowed border-[#E8EEF9] bg-white/70 opacity-60"
                : "cursor-pointer border-[#E8EEF9] bg-white hover:border-[#D4E1F8] hover:bg-[#FCFDFF]"
            }`}
          >
            <div className="flex items-center gap-[16px]">
              <div
                className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px]"
                style={{ backgroundColor: item.iconBackground }}
              >
                <item.icon className="h-[21px] w-[21px]" />
              </div>
              <span
                className={`text-[16px] font-normal leading-[24px] ${
                  item.danger ? "text-[#DC2626]" : "text-[#111827]"
                }`}
              >
                {item.label}
              </span>
            </div>
            <ChevronRight className="text-[22px] text-[#D1D5DB]" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default MoreSectionPanel;
