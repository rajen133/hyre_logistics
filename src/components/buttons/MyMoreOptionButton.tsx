import React from "react";
import { LuMoreVertical } from "react-icons/lu";
import Popup from "reactjs-popup";

import { MyMoreOptionsButtonInterface } from "./buttons.interface";

export default function MoreOptionsButton({
  options,
  width,
}: MyMoreOptionsButtonInterface) {
  const haveOptions = options?.filter((e) => !e)?.length;
  if (!!haveOptions) return;
  return (
    <Popup
      position="bottom right"
      closeOnDocumentClick
      contentStyle={{ width: width || "200px" }}
      disabled={options?.length < 1}
      trigger={
        <button className="button" data-testid="more-options-button">
          <div
            className={"rounded-full p-1 text-primary hover:bg-gray-100 p-2"}
          >
            <LuMoreVertical fontSize={16} />
          </div>
        </button>
      }
    >
      <div className={"flex flex-col "}>
        {options?.map((e, key) => {
          if (!e) return;
          const isLastItem = options?.length - 1 === key;
          return (
            <div
              style={
                e?.color && {
                  color: e?.color,
                }
              }
              className={`flex items-center gap-2 ${
                !isLastItem && "border-b-2"
              } px-2 py-2 text-primary text-[14px] cursor-pointer hover:bg-gray-100 }`}
              key={key}
              onClick={() => e.handler()}
            >
              <span>{e.name}</span>
            </div>
          );
        })}
      </div>
    </Popup>
  );
}
