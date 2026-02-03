import React from "react";
import { MyButton } from "components";
import { AppIconType } from "interfaces";

type ManagePackagesCardProps = {
  onEdit: () => void;
};

const ManagePackagesCard = ({ onEdit }: ManagePackagesCardProps) => {
  return (
    <div className="flex flex-col gap-2 items-start w-full  bg-gradient-to-r from-blue-500 to-purple-600 text-white  rounded-3xl p-4">
      <div className={"flex flex-col"}>
        <span className="text-base">Manage Packages & Invoices</span>
        <span className="text-xs  text-ash-100">
          Review, approve, and edit incoming package requests. Finalize and generate invoices—all in
          one place.
        </span>
      </div>
      <div className={"flex items-start"}>
        <MyButton
          className={"rounded-full text-white"}
          onClick={onEdit}
          iconType={AppIconType.EDIT}
          name={"Edit"}
          variant={"filled"}
          size={"middle"}
        />
      </div>
    </div>
  );
};

export default ManagePackagesCard;
