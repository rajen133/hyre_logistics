import React, { JSX, useMemo } from "react";
import Popup from "reactjs-popup";

import { StatusColorEnum } from "interfaces";

interface StatusButtonInterface {
  status: {
    label: string;
    value: string;
    color: StatusColorEnum;
    hide?: boolean;
  }[];
  active: string;
  width?: string;
  topChildren?: JSX.Element;
  isDisabled?: boolean;
  onChangeHandler(selectedValue: string): any;
}
export default function StatusButton({
  active,
  width,
  status,
  isDisabled,
  topChildren,
  onChangeHandler,
}: StatusButtonInterface) {
  const activeDetails = useMemo(() => {
    return status?.find((e) => e?.value === active);
  }, [status, active]);
  const makeDisable = (() => {
    if (isDisabled) return true;
    return status?.filter((e) => !e?.hide)?.length === 0; //when no options to select
  })();
  return (
    <Popup
      position="bottom right"
      closeOnDocumentClick
      contentStyle={{ width: width || "150px" }}
      disabled={makeDisable}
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
        {topChildren && topChildren}
        {status?.map((e, key) => {
          if (!e || e?.hide) return;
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
