import React, { useContext, useEffect } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { usePageQueryHook } from "hooks";
import { PageTemplate } from "templates";
import { BusinessPermissionEnum, IconTypeEnum } from "interfaces";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";

import { BookDataContext } from "../context";
import { BookColumns } from "../components";

function BookPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(BookDataContext);
  const { search } = usePageQueryHook();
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
        <FilterComponent
          inputFields={{
            haveSearchFilter: true,
          }}
          configuration={{
            showInLineFilterButton: true,
            filterRightChildren: (
              <div className={"flex items-center gap-2"}>
                <AuthWrapper
                  business_permission={BusinessPermissionEnum.BOOK_UPDATE}
                >
                  <MyButton
                    iconType={IconTypeEnum.ADD}
                    size={"sm"}
                    colorType={"white"}
                    isOutline
                    name={"Add Quantity"}
                    onClick={() => navigate(PageLinks.book.quantity())}
                  />
                </AuthWrapper>
                <AuthWrapper
                  hideChild
                  business_permission={BusinessPermissionEnum.BOOK_CREATE}
                >
                  <MyButton
                    isOutline
                    size={"sm"}
                    colorType={"primary"}
                    name={"Add"}
                    iconType={IconTypeEnum.ADD}
                    onClick={() => navigate(PageLinks.book.create)}
                  />
                </AuthWrapper>
              </div>
            ),
          }}
        />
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
