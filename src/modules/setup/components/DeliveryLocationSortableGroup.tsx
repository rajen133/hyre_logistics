import React from "react";
import { Reorder } from "framer-motion";
import { IDeliveryLocation } from "interfaces";
import { FiMenu } from "react-icons/fi";

interface DeliveryLocationSortableGroupProps {
  title: string;
  items: IDeliveryLocation[];
  emptyLabel: string;
  disabled?: boolean;
  onReorder(items: IDeliveryLocation[]): void;
  onReorderCommit(items: IDeliveryLocation[], draggedId: string): Promise<void> | void;
  renderItem(item: IDeliveryLocation): React.ReactNode;
}

function DeliveryLocationSortableGroup({
  title,
  items,
  emptyLabel,
  disabled = false,
  onReorder,
  onReorderCommit,
  renderItem,
}: DeliveryLocationSortableGroupProps) {
  const draggedIdRef = React.useRef<string | null>(null);

  return (
    <div className="rounded-2xl border border-[#eaecf0] bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#101828]">{title}</h3>
          <p className="text-xs text-[#667085]">
            Drag to reorder sibling {items?.[0]?.nodeType === "REGION" ? "regions" : "sub-zones"}.
          </p>
        </div>
      </div>

      {items?.length ? (
        <Reorder.Group
          axis="y"
          values={items}
          onReorder={disabled ? () => undefined : onReorder}
          className="flex flex-col gap-3"
        >
          {items.map((item) => (
            <Reorder.Item
              key={item._id}
              value={item}
              dragListener={!disabled}
              onDragStart={() => {
                draggedIdRef.current = item._id;
              }}
              onDragEnd={() => {
                const draggedId = draggedIdRef.current;
                draggedIdRef.current = null;
                if (!draggedId || disabled) return;
                void onReorderCommit(items, draggedId);
              }}
              whileDrag={{
                scale: 1.01,
                boxShadow: "0 18px 48px rgba(15, 23, 42, 0.16)",
              }}
              transition={{
                layout: { duration: 0.18, ease: "easeOut" },
              }}
              className="overflow-hidden rounded-2xl border border-[#eaecf0] bg-white"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-full min-h-[72px] items-center px-3 text-[#98a2b3]">
                  <FiMenu className="text-lg" />
                </div>
                <div className="min-w-0 flex-1 pr-3">{renderItem(item)}</div>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      ) : (
        <div className="rounded-xl border border-dashed border-[#d0d5dd] px-4 py-6 text-sm text-[#667085]">
          {emptyLabel}
        </div>
      )}
    </div>
  );
}

export default DeliveryLocationSortableGroup;
