import React, { useMemo } from "react";
import Popup from "reactjs-popup";

import { StatusColorEnum } from "interfaces";

interface StatusButtonInterface {
  status: { label: string; value: string; color: StatusColorEnum }[];
  active: string;
  width?: string;
  isDisabled?: boolean;
  onChangeHandler(active_value: string): any;
}
export default function StatusButton({
  active,
  width,
  status,
  isDisabled,
  onChangeHandler,
}: StatusButtonInterface) {
  const activeDetails = useMemo(() => {
    return status?.find((e) => e?.value === active);
  }, [status, active]);
  return (
    <Popup
      position="bottom right"
      closeOnDocumentClick
      contentStyle={{ width: width || "150px" }}
      disabled={isDisabled}
      trigger={
        <button
          style={{
            backgroundColor: activeDetails?.color,
          }}
          className={`button text-white text-[12px] px-3 py-1 text-center rounded-full cursor-pointer shadow-sm`}
          data-testid="more-options-button "
        >
          {activeDetails?.label}
        </button>
      }
    >
      <div className={"flex flex-col gap-2 p-2 "}>
        {status?.map((e, key) => {
          return (
            <div
              style={{ backgroundColor: e?.color }}
              className={`flex items-center justify-center gap-2  p-1 py-1 text-[10px] cursor-pointer text-white rounded-full text-center`}
              key={key}
              onClick={() => onChangeHandler(e?.value)}
            >
              <span>{e.label}</span>
            </div>
          );
        })}
      </div>
    </Popup>
  );
}
