import React, { useContext, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { AuthWrapper, MyButton, TableComponent } from "components";
import { IconTypeEnum } from "interfaces";
import { PageLinks } from "routes";

import { ProductRequestTableColumn } from "../components";
import { ProductRequestContext } from "../context";
import { PageTemplate } from "templates";

function ProductRequestPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(ProductRequestContext);

  const TableColumns = ProductRequestTableColumn({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate title={"Product Request"}>
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-end"}>
          {/*TODO: business permission*/}
          <AuthWrapper hideChild={true}>
            <MyButton
              onClick={() => navigate(PageLinks.inventoryProductRequest.create)}
              size={"sm"}
              name={"Add"}
              iconType={IconTypeEnum.ADD}
              colorType={"dark_blue"}
            />
          </AuthWrapper>
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={TableColumns}
          dataSource={lists}
        />
      </div>
    </PageTemplate>
  );
}

export default ProductRequestPage;
