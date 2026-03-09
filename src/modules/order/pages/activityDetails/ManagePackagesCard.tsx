import React from "react";
import { MyButton, PackageIcon } from "components";
import { AppIconType } from "interfaces";

type ManagePackagesCardProps = {
  onEdit: () => void;
};

const ManagePackagesCard = ({ onEdit }: ManagePackagesCardProps) => {
  return (
    <div
      className="relative flex w-full min-h-fit bg-gradient-to-l from-[#4F32F6] via-[#4E5BCE] to-[#3F9EF8] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)]
        rounded-3xl p-5"
    >
      <div className="flex flex-col gap-2 max-w-[75%] z-10">
        <span className="text-xl text-white font-semibold">Manage Packages & Invoices</span>

        <span className="text-sm text-white leading-4">
          Review, approve and edit incoming package requests. Finalize and generate invoices- all in
          one place.
        </span>

        <div className="pt-6">
          <MyButton
            className="text-base !bg-white text-[#4E5BCE] font-semibold rounded-lg
                       [&:hover]:!bg-white [&:hover]:!text-[#4E5BCE] [&:hover]:!opacity-80"
            onClick={onEdit}
            iconType={AppIconType.EDIT}
            name="Edit"
            variant="filled"
            size="middle"
          />
        </div>
      </div>

      <div className="absolute bottom-0 right-0 pointer-events-none">
        <PackageIcon />
      </div>
    </div>
  );
};

export default ManagePackagesCard;
