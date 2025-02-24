import React from "react";

import { getFullNameHandler } from "utils";
import { DisplayImageComponent } from "components";

import { UserTableProfileInterface } from "./interfaces";

function UserTableProfile({
  user_id,
  details,
  onClick,
  configuration,
}: UserTableProfileInterface) {
  const isSizeSm = configuration?.size === "sm";

  return (
    <div
      title={user_id}
      className={`flex items-center ${isSizeSm ? "gap-1" : "gap-2"} `}
      onClick={onClick ? onClick : undefined}
    >
      <DisplayImageComponent
        customStyle={isSizeSm ? "h-[20px] w-[20px] text-[8px]" : ""}
        name={details?.firstName}
        imagePath={details?.profile}
      />
      <div className={"flex flex-col flex-1"}>
        <span
          className={`font-displaySemiBold ${
            isSizeSm ? "text-[12px]" : "text-[14px]"
          } `}
        >
          {getFullNameHandler({
            first_name: details?.firstName || "Unknown",
            last_name: details?.lastName,
            middle_name: details?.middleName,
          })}
        </span>
        {(details?.role || details?.userName) && (
          <span
            className={`text-gray-500 ${
              isSizeSm ? "text-[10px]" : "text-[12px]"
            } `}
          >
            @{details?.userName || details?.role}
          </span>
        )}
      </div>
    </div>
  );
}

export default UserTableProfile;
