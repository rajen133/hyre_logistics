import React from "react";

import { UserTableProfileInterface } from "./interfaces";
import { DisplayImageComponent } from "components";

function UserTableProfile({ details, onClick }: UserTableProfileInterface) {
  return (
    <div
      className={"flex items-center gap-2"}
      onClick={onClick ? onClick : undefined}
    >
      <DisplayImageComponent
        name={details?.firstName}
        imagePath={details?.profile}
      />

      <div className={"flex flex-col"}>
        <span className={"font-displaySemiBold text-[14px]"}>
          {details?.firstName} {details?.middleName} {details?.lastName}
        </span>
      </div>
    </div>
  );
}

export default UserTableProfile;
