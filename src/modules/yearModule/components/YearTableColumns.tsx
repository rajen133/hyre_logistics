import React, { useContext } from "react";
import {
  BusinessPermissionEnum,
  IconTypeEnum,
  RoleTypeEnum,
  TableColumnInterface,
  YearEnumStatus,
  YearInterface,
} from "interfaces";
import { useNavigate } from "react-router-dom";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import { getIconHelper } from "utils";

import { YearContext } from "../context";
import { useAuthorizationHook } from "hooks";

function YearTableColumns(): TableColumnInterface<YearInterface>[] {
  const navigate = useNavigate();
  const { handlers } = useContext(AppContext);
  const {
    handlers: { deleteYearHandler, getYearsHandler, setActiveYearHandler },
  } = useContext(YearContext);
  const {
    optionObjects: { gradeOptionsObject },
  } = useContext(OptionContext);
  const ToggleOnIcon = getIconHelper(IconTypeEnum.TOGGLE_ON);
  const ToggleOffIcon = getIconHelper(IconTypeEnum.TOGGLE_OFF);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(BusinessPermissionEnum.YEAR_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.YEAR_UPDATE);
  const canSetActiveYear = checkHaveAccess(null, RoleTypeEnum.ADMIN);

  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData) {
        return (
          <div className={"flex items-center gap-2"}>{renderData?.name}</div>
        );
      },
    },
    {
      title: "Type",
      render(renderData) {
        return <span>{renderData?.year_type?.name}</span>;
      },
    },
    {
      title: "Associated Grade",
      render(renderData) {
        return <span>{gradeOptionsObject[renderData?.grade_id]?.name}</span>;
      },
    },
    {
      title: "Status",

      render(renderData) {
        const isActive = renderData?.status == YearEnumStatus.ACTIVE;
        return (
          <div
            onClick={() =>
              canSetActiveYear &&
              setActiveYearHandler(renderData?.id, {
                onSuccess() {
                  getYearsHandler();
                  !isActive && handlers?.setActiveYearHandler(renderData?.id);
                },
              })
            }
            title={isActive ? "Active Year" : "In-active year"}
            className={` ${
              isActive ? "text-green-500" : "text-gray-100"
            } text-[25px]`}
          >
            {isActive ? <ToggleOnIcon /> : <ToggleOffIcon />}
          </div>
        );
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              canEdit && {
                name: "Edit",
                handler() {
                  navigate(PageLinks.year.editYear(renderData?.id));
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteYearHandler(renderData?.id, {
                    onSuccess(): any {
                      getYearsHandler();
                    },
                  });
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default YearTableColumns;
