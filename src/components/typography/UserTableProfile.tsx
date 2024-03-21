import React from "react";

import { UserTableProfileInterface } from "./interfaces";
import { DisplayImageComponent } from "components";

function UserTableProfile({
  details,
  onClick,
  configuration,
}: UserTableProfileInterface) {
  const isSizeSm = configuration?.size === "sm";
  return (
    <div
      className={"flex items-center gap-2"}
      onClick={onClick ? onClick : undefined}
    >
      <DisplayImageComponent
        customStyle={isSizeSm ? "h-[22px] w-[18px] text-[10px]" : ""}
        name={details?.firstName}
        imagePath={details?.profile}
      />

      <div className={"flex flex-col"}>
        <span
          className={`font-displaySemiBold ${
            isSizeSm ? "text-[12px]" : "text-[14px]"
          } `}
        >
          {details?.firstName} {details?.middleName} {details?.lastName}
        </span>
        {configuration?.show_role && (
          <span
            className={`text-gray-500 ${
              isSizeSm ? "text-[10px]" : "text-[12px]"
            } `}
          >
            @{details?.role}
          </span>
        )}
      </div>
    </div>
  );
}

export default UserTableProfile;
