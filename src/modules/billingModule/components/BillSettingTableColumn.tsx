import React, { useContext } from "react";

import {
  BillSettingInterface,
  BillSettingScopeEnum,
  BusinessPermissionEnum,
  TableColumnInterface,
} from "interfaces";
import { AppContext, OptionContext } from "context";
import { MyMoreOptionButton } from "components";

import { BillSettingContext } from "../context";
import { capitalizeAfterSpace, commaSeparator } from "utils";
import { useAuthorizationHook } from "hooks";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "routes";

function BillSettingTableColumn({
  scope,
  query,
}: {
  scope: BillSettingScopeEnum;
  query: any;
}): TableColumnInterface<BillSettingInterface>[] {
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(BillSettingContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    optionObjects: {
      gradeOptionsObject,
      streamOptionsObject,
      gradeLevelOptionsObject,
      yearOptionsObject,
    },
  } = useContext(OptionContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const navigate = useNavigate();
  const isScopeGrade = scope == BillSettingScopeEnum.GRADE;
  const canDelete = checkHaveAccess(BusinessPermissionEnum.BILL_SETTING_DELETE);
  const canEdit = checkHaveAccess(BusinessPermissionEnum.BILL_SETTING_UPDATE);
  const featureSettings = profileDetails?.preference?.features;
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Year",
      render(renderData) {
        return (
          <span>{yearOptionsObject?.[renderData?.year_id]?.name || "-"}</span>
        );
      },
    },
    isScopeGrade && {
      title: "Grade",
      render(renderData) {
        const name = `${gradeOptionsObject[renderData?.grade_id]?.name}`;
        return <span>{name}</span>;
      },
    },
    isScopeGrade &&
      featureSettings?.show_level && {
        title: "Level",
        render(renderData) {
          const name = `${gradeLevelOptionsObject[renderData?.level_id]?.name}`;
          return <span>{name}</span>;
        },
      },
    isScopeGrade &&
      featureSettings?.show_stream && {
        title: "Stream",
        render(renderData) {
          const name = `${streamOptionsObject[renderData?.stream_id]?.name}`;
          return <span>{name}</span>;
        },
      },

    {
      title: "Scope",
      render(renderData) {
        return (
          <span>
            {renderData?.scope == BillSettingScopeEnum.ALL
              ? "All"
              : capitalizeAfterSpace(renderData?.scope)}
          </span>
        );
      },
    },
    {
      title: "Type",
      render(renderData) {
        return <span>{capitalizeAfterSpace(renderData?.type)}</span>;
      },
    },
    {
      title: "Base Fee (Rs.)",
      render(renderData) {
        return (
          <span>{commaSeparator(renderData?.setting?.base_fee) || 0}</span>
        );
      },
    },
    {
      title: "Per Day (Rs.)",
      render(renderData) {
        return (
          <span>{commaSeparator(renderData?.setting?.daily_fee) || 0}</span>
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
                  navigate(PageLinks.billSetting.edit(renderData?.id));
                },
              },
              canDelete && {
                name: "Delete",
                handler() {
                  deleteHandler(renderData?.id, {
                    onSuccess(): any {
                      getListsHandler(query);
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

export default BillSettingTableColumn;
