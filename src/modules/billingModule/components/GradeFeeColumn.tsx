import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  BusinessPermissionEnum,
  GradeFeeInterface,
  TableColumnInterface,
} from "interfaces";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";

import { GradeFeeContext } from "../context";
import { useAuthorizationHook } from "hooks";
import { OptionContext } from "context";
import { commaSeparator } from "utils";

function GradeFeeColumn(query: any): TableColumnInterface<GradeFeeInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteHandler, getListsHandler },
  } = useContext(GradeFeeContext);
  const { checkHaveAccess } = useAuthorizationHook();
  const canDelete = checkHaveAccess(
    BusinessPermissionEnum.GRADE_WISE_FEE_DELETE,
  );
  const {
    optionObjects: {
      gradeOptionsObject,
      gradeLevelOptionsObject,
      streamOptionsObject,
      feeCategoryOptionsObject,
    },
  } = useContext(OptionContext);
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Category",
      render(renderData, key) {
        return (
          <span>
            {feeCategoryOptionsObject[renderData?.fee_category_id]?.title ||
              "-"}
          </span>
        );
      },
    },
    {
      title: "Grade",
      render(renderData) {
        const name = (() => {
          let value = `${gradeOptionsObject[renderData?.grade_id]?.name}`;
          if (renderData?.stream_id) {
            value.concat(
              ` [${streamOptionsObject[renderData?.stream_id]?.name}]`,
            );
          }
          if (renderData?.level_id) {
            value.concat(
              ` [${gradeLevelOptionsObject[renderData?.level_id]?.name}]`,
            );
          }
          return value;
        })();

        return <span>{name}</span>;
      },
    },
    {
      title: "Amount",
      render(renderData) {
        return <span>Rs. {commaSeparator(renderData?.amount)}</span>;
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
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

export default GradeFeeColumn;
