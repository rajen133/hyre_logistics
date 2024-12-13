import React from "react";

import { TableColumnInterface, TenantInterface } from "interfaces";
import { DisplayImageComponent } from "components";

function TenantTableColumn(
  query: any,
): TableColumnInterface<TenantInterface>[] {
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

    // {
    //   title: "Action",
    //   render(renderData) {
    //     return (
    //       <MyMoreOptionButton
    //         options={[
    //           {
    //             name: "Edit",
    //             handler() {
    //               navigate(PageLinks.tenant.edit(renderData?.id));
    //             },
    //           },
    //           {
    //             name: "Delete",
    //             handler() {
    //               deleteHandler(renderData?.id, {
    //                 onSuccess(payload?: any): any {
    //                   getListsHandler(query);
    //                 },
    //               });
    //             },
    //           },
    //         ]}
    //       />
    //     );
    //   },
    // },
  ];
}

export default TenantTableColumn;
