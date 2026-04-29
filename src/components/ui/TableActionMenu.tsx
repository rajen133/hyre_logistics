import React from "react";
import MyMoreOption from "./MyMoreOption";

export interface TableActionItem {
  label: string;
  color?: string;
  icon?: React.ReactNode;
  showOnHover?: boolean;
  onClick: () => any;
}

interface TableActionMenuProps {
  items: TableActionItem[];
  className?: string;
}

function TableActionMenu({ items, className }: TableActionMenuProps) {
  const hoverItems = items.filter((item) => item.showOnHover);
  const dropdownItems = items.filter((item) => !item.showOnHover);

  if (!hoverItems.length && !dropdownItems.length) {
    return null;
  }

  return (
    <div className={`relative group flex items-center justify-end ${className ?? ""}`}>
      {hoverItems.length ? (
        <div className="absolute right-9 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
          {hoverItems.map((item) => (
            <button
              key={item.label}
              type="button"
              title={item.label}
              onClick={item.onClick}
              className="h-8 w-8 rounded-full flex items-center justify-center text-[16px] leading-none text-gray-500 hover:text-primary hover:bg-ash-50"
            >
              {item.icon ?? item.label}
            </button>
          ))}
        </div>
      ) : null}
      <MyMoreOption items={dropdownItems} />
    </div>
  );
}

export default TableActionMenu;
