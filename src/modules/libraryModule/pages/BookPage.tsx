import React, { useContext, useEffect } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { PageTemplate } from "templates";
import { AuthWrapper, MyButton, TableComponent } from "components";
import { IconTypeEnum, BusinessPermissionEnum } from "interfaces";
import { PageLinks } from "routes";

import { BookColumns } from "../components";
import { BookDataContext } from "../context";

function BookPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(BookDataContext);

  const tableColumn = BookColumns({});

  useEffect(() => {
    getListsHandler({});
  }, []);
  return (
    <PageTemplate
      title={"Book"}
      breadcrumb={[
        {
          name: "Library",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"flex justify-between items-center"}>
          <div></div>
          <div className={"flex items-center gap-5"}>
            <AuthWrapper permission={BusinessPermissionEnum.BOOK_UPDATE}>
              <MyButton
                colorType={"white"}
                isOutline
                name={"Add Quantity"}
                onClick={() => navigate(PageLinks.book.quantity())}
              />
            </AuthWrapper>
            <AuthWrapper
              hideChild
              permission={BusinessPermissionEnum.BOOK_CREATE}
            >
              <MyButton
                colorType={"primary"}
                name={"Add"}
                iconType={IconTypeEnum.ADD}
                onClick={() => navigate(PageLinks.book.create)}
              />
            </AuthWrapper>
          </div>
        </div>
        <TableComponent
          loading={{
            isLoading: isLoading,
          }}
          column={tableColumn}
          dataSource={lists}
        />
        <Outlet />
      </div>
    </PageTemplate>
  );
}

export default BookPage;
