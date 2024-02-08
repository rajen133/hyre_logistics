import React, { useContext, useEffect } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { PageTemplate } from "templates";
import { IconTypeEnum, PermissionEnum } from "interfaces";
import {
  AuthWrapper,
  MyButton,
  TableComponent,
  FilterComponent,
} from "components";

import { BookDataContext } from "../context";
import { BookColumns } from "../components";
import usePageQueryHooks from "../../../hooks/usePageQueryHook";

function BookPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(BookDataContext);
  const { search } = usePageQueryHooks();
  const tableColumn = BookColumns({});

  useEffect(() => {
    getListsHandler(search ? { search_text: search } : {});
  }, [search]);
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
        <div className={"flex items-center justify-between"}>
          <FilterComponent haveSearch />
          <div className={"flex items-center gap-2"}>
            <AuthWrapper permission={PermissionEnum.BOOK_UPDATE}>
              <MyButton
                colorType={"white"}
                isOutline
                name={"Add Quantity"}
                onClick={() => navigate(PageLinks.book.quantity())}
              />
            </AuthWrapper>
            <AuthWrapper hideChild permission={PermissionEnum.BOOK_CREATE}>
              <MyButton
                colorType={"primary"}
                name={"Add"}
                iconType={IconTypeEnum.ADD}
                onClick={() => navigate(PageLinks.book.create)}
              />
            </AuthWrapper>
          </div>
        </div>

        <div className={"flex justify-between items-center"}>
          <div></div>
          <div className={"flex items-center gap-2"}></div>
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
