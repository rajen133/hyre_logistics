import React, { useContext, useEffect, useMemo } from "react";

import { OptionContext } from "context";
import { getFullNameHandler } from "utils";
import { DisplayImageComponent } from "components";

import { UserTableProfileInterface } from "./interfaces";

function UserTableProfile({
  user_id,
  details,
  onClick,
  configuration,
}: UserTableProfileInterface) {
  const {
    optionObjects: { usersDetailsObject },
    handlers: { getUserDetailsHandler },
  } = useContext(OptionContext);
  useEffect(() => {
    if (user_id && !usersDetailsObject[user_id]) {
      getUserDetailsHandler(user_id);
    }
  }, [user_id]);
  const isSizeSm = configuration?.size === "sm";
  const userDetails = useMemo(() => {
    return usersDetailsObject?.[user_id];
  }, [user_id, usersDetailsObject]);
  return (
    <div
      className={`flex items-center ${isSizeSm ? "gap-1" : "gap-2"} `}
      onClick={onClick ? onClick : undefined}
    >
      {(userDetails?.name || details?.firstName) && (
        <DisplayImageComponent
          customStyle={isSizeSm ? "h-[20px] w-[20px] text-[8px]" : ""}
          name={userDetails?.name || details?.firstName}
          imagePath={userDetails?.image || details?.profile}
        />
      )}
      <div className={"flex flex-col flex-1"}>
        <span
          className={`font-displaySemiBold ${
            isSizeSm ? "text-[12px]" : "text-[14px]"
          } `}
        >
          {userDetails?.name ||
            getFullNameHandler({
              first_name: details?.firstName,
              last_name: details?.lastName,
              middle_name: details?.middleName,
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
