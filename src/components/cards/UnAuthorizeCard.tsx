import React from "react";
import PermissionErrorImage from "assets/images/permission-error.svg";
function UnAuthorizeCard() {
  return (
    <div className={"flex flex-col gap-10 items-center justify-center"}>
      <img
        className={"w-[150px] object-cover"}
        src={PermissionErrorImage}
        alt={"unauthorized"}
      />
      <div className={"flex flex-col text-center"}>
        <b className={"text-[25px]"}>401 - Unauthorized</b>
        <span className={"text-[16px] text-gray-500"}>
          You don't have access to this page
        </span>
      </div>
    </div>
  );
}

export default UnAuthorizeCard;
