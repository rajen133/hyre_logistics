import React, { useContext, useEffect } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
import { usePageQueryHook } from "hooks";
import { PageTemplate } from "templates";
import {
  BookInterface,
  BusinessPermissionEnum,
  IconTypeEnum,
} from "interfaces";
import {
  AuthWrapper,
  FilterComponent,
  MyButton,
  TableComponent,
} from "components";

import { BookDataContext } from "../context";
import { BookColumns } from "../components";
import { getBookConditionOptionHandler } from "utils";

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
  const onSubmitQueryHandle = (query: any) => {
    getListsHandler(
      query?.search
        ? {
            search_text: query?.search,
            ...(query?.condition && { condition: query?.condition }),
          }
        : {
            ...(query?.condition && { condition: query?.condition }),
          },
    );
  };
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
            customSelectFields: [
              {
                name: "condition",
                label: "Condition",
                options: getBookConditionOptionHandler(),
              },
            ],
          }}
          configuration={{
            hideSubmitValuesInQuery: true,
            onSubmitHandler: onSubmitQueryHandle,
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
                    size={"sm"}
                    colorType={"dark_blue"}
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
          onRowClickHandler={(key, data: BookInterface) => {
            navigate(PageLinks.book.details(data?.group));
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
