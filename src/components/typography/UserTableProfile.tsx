import React from "react";

import { UserTableProfileInterface } from "./interfaces";

function UserTableProfile({ details, onClick }: UserTableProfileInterface) {
  return (
    <div
      className={"flex items-center gap-2"}
      onClick={onClick ? onClick : undefined}
    >
      <div className={"relative"}>
        {details?.profile ? (
          <img
            src={details?.profile}
            className={"w-[40px] h-[40px] rounded-full object-contain"}
          />
        ) : (
          <div
            className={
              "flex items-center justify-center w-[30px] h-[30px] rounded-full bg-primary text-white font-displaySemiBold uppercase"
            }
          >
            {details?.firstName?.charAt(0)}
            {details?.lastName?.charAt(0)}
          </div>
        )}
      </div>

      <div className={"flex flex-col"}>
        <span className={"font-displaySemiBold text-[14px]"}>
          {details?.firstName} {details?.middleName} {details?.lastName}
        </span>
      </div>
    </div>
  );
}

export default UserTableProfile;
