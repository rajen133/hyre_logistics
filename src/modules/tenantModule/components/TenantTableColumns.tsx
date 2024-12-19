import React from "react";

import {
  StatusColorEnum,
  TableColumnInterface,
  TenantInterface,
} from "interfaces";
import {
  DisplayImageComponent,
  MyMoreOptionButton,
  StatusButton,
} from "components";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";

function TenantTableColumn(
  query: any,
): TableColumnInterface<TenantInterface>[] {
  const navigate = useNavigate();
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
          <div className={"flex items-center gap-2"}>
            <DisplayImageComponent
              name={renderData?.name}
              imagePath={renderData?.logo}
            />
            {renderData?.name}
          </div>
        );
      },
    },
    {
      title: "Status",
      render(renderData) {
        return (
          <StatusButton
            onChangeHandler={() => {}}
            active={renderData?.status?.toString()}
            isDisabled={true}
            status={[
              {
                label: "Active",
                color: StatusColorEnum.GREEN,
                value: "1",
              },
              {
                label: "Inactive",
                color: StatusColorEnum.RED,
                value: "0",
              },
            ]}
          />
        );
      },
    },

    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.tenant.edit(renderData?.id));
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default TenantTableColumn;
