import React from "react";
import { getIconHelper } from "utils";
import { IconTypeEnum } from "interfaces";

function TotalCardComponent({
  type,
  count,
}: {
  type: "student" | "teacher" | "staff" | "user";
  count: number;
}) {
  let title, Icon, bgColor, iconColor;
  const StudentIcon = getIconHelper(IconTypeEnum.STUDENT);
  const TeacherIcon = getIconHelper(IconTypeEnum.TEACHER);
  const StaffIcon = getIconHelper(IconTypeEnum.STAFF);
  const SystemUserIcon = getIconHelper(IconTypeEnum.USER);
  switch (type) {
    case "student":
      title = "Total Students";
      Icon = StudentIcon;
      bgColor = "bg-blue-100";
      iconColor = "bg-blue-500";
      break;
    case "teacher":
      title = "Total Teachers";
      Icon = TeacherIcon;
      bgColor = "bg-red-100";
      iconColor = "bg-red-500";
      break;
    case "staff":
      title = "Total Staffs";
      Icon = StaffIcon;
      bgColor = "bg-purple-100";
      iconColor = "bg-purple-500";
      break;
    case "user":
      title = "Total Users";
      Icon = SystemUserIcon;
      bgColor = "bg-pink-50";
      iconColor = "bg-pink-400";
      break;
  }
  return (
    <div
      className={`flex flex-col items-center gap-2 justify-center ${bgColor} min-h-[150px] rounded-md cursor-pointer`}
    >
      <div className={`${iconColor} text-white p-2 text-[20px] rounded-md`}>
        <Icon />
      </div>
      <span className={"text-[16px] "}>{title}</span>
      <span className={"text-[20px] font-displaySemiBold"}>{count || "-"}</span>
    </div>
  );
}

export default TotalCardComponent;
