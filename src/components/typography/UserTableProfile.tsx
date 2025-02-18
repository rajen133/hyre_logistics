import React, { useContext, useMemo, useState } from "react";

import { OptionContext } from "context";
import { getFullNameHandler } from "utils";

import { UserTableProfileInterface } from "./interfaces";
import { RoleTypeEnum } from "interfaces";
import { DisplayImageComponent } from "components";

function UserTableProfile({
  user_id,
  details,
  onClick,
  configuration,
  userRole,
}: UserTableProfileInterface) {
  const {
    optionObjects: { studentOptionsObject },
  } = useContext(OptionContext);

  const isSizeSm = configuration?.size === "sm";
  const userDetails = useMemo(() => {
    if (userRole == RoleTypeEnum.STUDENT) {
      return studentOptionsObject?.[user_id];
    }
  }, [user_id, userRole, studentOptionsObject]);

  const selectedBGColor = useMemo(() => {
    const colors = [
      "#E83350",
      "#d54849",
      "#0ABDE3",
      "#A3CB37",
      "#FAD02E",
      "#8B78E6",
    ];
    const lightColor = [
      "#FEEBEC",
      "#FDEAEA",
      "#EFFFFF",
      "#F6FBE6",
      "#FEFBE4",
      "#F6F4FE",
    ];
    const randomIndex = Math.floor(Math.random() * colors.length);
    return {
      color: colors[randomIndex],
      lightColor: lightColor[randomIndex],
    };
  }, [details?.firstName]);

  const isOnlyName = !(configuration?.show_role || configuration?.showUserName);

  return (
    <div
      className={`flex items-center ${isSizeSm ? "gap-1" : "gap-2"} ${
        isOnlyName ? "rounded-full pr-4 bg-opacity-75" : ""
      }`}
      style={{
        backgroundColor:
          isOnlyName && configuration?.showBgColor
            ? selectedBGColor?.lightColor
            : "",
      }}
      onClick={onClick ? onClick : undefined}
    >
      {(userDetails?.first_name || details?.firstName) && (
        <DisplayImageComponent
          color={selectedBGColor?.color}
          lastName={userDetails?.last_name}
          customStyle={isSizeSm ? "h-[22px] w-[22px] text-[10px]" : ""}
          name={userDetails?.first_name || details?.firstName}
          imagePath={userDetails?.image || details?.profile}
        />
      )}
      <div className={`flex flex-col flex-1 ${isOnlyName ? "" : ""}`}>
        <span
          className={` ${
            isSizeSm ? "text-[12px]" : "text-[14px] font-displaySemiBold"
          } `}
        >
          {getFullNameHandler({
            first_name: userDetails?.first_name || details?.firstName,
            last_name: userDetails?.last_name || details?.lastName,
            middle_name: userDetails?.middle_name || details?.middleName,
          })}
        </span>
        {((configuration?.show_role && details?.role) ||
          (configuration?.showUserName && details?.userName)) && (
          <span
            className={`text-gray-500 ${
              isSizeSm ? "text-[10px]" : "text-[12px]"
            } `}
          >
            @{configuration?.showUserName ? details?.userName : details?.role}
          </span>
        )}
      </div>
    </div>
  );
}

export default UserTableProfile;
