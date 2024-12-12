import React, { useContext, useMemo } from "react";

import { OptionContext } from "context";
import { getFullNameHandler } from "utils";
import { DisplayImageComponent } from "components";

import { UserTableProfileInterface } from "./interfaces";
import { RoleTypeEnum } from "interfaces";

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

  return (
    <div
      className={`flex items-center ${isSizeSm ? "gap-1" : "gap-2"} `}
      onClick={onClick ? onClick : undefined}
    >
      {(userDetails?.first_name || details?.firstName) && (
        <DisplayImageComponent
          customStyle={isSizeSm ? "h-[20px] w-[20px] text-[8px]" : ""}
          name={userDetails?.first_name || details?.firstName}
          imagePath={userDetails?.image || details?.profile}
        />
      )}
      <div className={"flex flex-col flex-1"}>
        <span
          className={`font-displaySemiBold ${
            isSizeSm ? "text-[12px]" : "text-[14px]"
          } `}
        >
          {getFullNameHandler({
            first_name: userDetails?.first_name || details?.firstName,
            last_name: userDetails?.last_name || details?.lastName,
            middle_name: userDetails?.middle_name || details?.middleName,
          })}
        </span>
        {((configuration?.show_role && details?.role) ||
          (configuration?.show_user_name && details?.user_name)) && (
          <span
            className={`text-gray-500 ${
              isSizeSm ? "text-[10px]" : "text-[12px]"
            } `}
          >
            @
            {configuration?.show_user_name ? details?.user_name : details?.role}
          </span>
        )}
      </div>
    </div>
  );
}

export default UserTableProfile;
