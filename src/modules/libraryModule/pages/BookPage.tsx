import React, { useContext, useEffect, useState } from "react";

import { Outlet, useNavigate } from "react-router-dom";

import { PageLinks } from "routes";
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
import { GenerateBarCodeModal } from "../modal";

function BookPage() {
  const navigate = useNavigate();
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(BookDataContext);
  const [selectedBooks, setSelectedBooks] = useState<BookInterface[]>([]);
  const [generateBarCodeModalOpen, setBarCodeModal] = useState(false);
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
            ...(query?.display == "individual" && { individual: 1 }),
          }
        : {
            ...(query?.condition && { condition: query?.condition }),
            ...(query?.display == "individual" && { individual: 1 }),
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
        {selectedBooks?.length > 0 ? (
          <div className={"flex items-center gap-2 text-[12px] text-gray-500"}>
            <span>{selectedBooks?.length} books selected</span>
            <div className={"flex items-center gap-2"}>
              <MyButton
                isOutline
                size={"sm"}
                iconType={IconTypeEnum.BARCODE}
                name={"Generate Barcode"}
                onClick={() => setBarCodeModal(true)}
              />
            </div>
          </div>
        ) : (
          <FilterComponent
            inputFields={{
              haveSearchFilter: true,
              customSelectFields: [
                {
                  name: "condition",
                  label: "Condition",
                  options: getBookConditionOptionHandler(),
                },
                {
                  name: "display",
                  label: "List",
                  defaultValue: "group",
                  options: [
                    {
                      label: "Group",
                      value: "group",
                    },
                    {
                      label: "Individual",
                      value: "individual",
                    },
                  ],
                },
              ],
            }}
            configuration={{
              hideSubmitValuesInQuery: true,
              onSubmitHandler: onSubmitQueryHandle,
              showInLineFilterButton: true,
              doSubmitOnChange: true,
              inputNumberColumns: 5,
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
        )}
        <TableComponent
          selectable={{
            isSelectable: true,
            onSelectHandler(values) {
              setSelectedBooks(values);
            },
          }}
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
        {generateBarCodeModalOpen && selectedBooks?.length > 0 && (
          <GenerateBarCodeModal
            closeHandler={() => setBarCodeModal(false)}
            books={selectedBooks?.map((e) => {
              return {
                name: e?.name,
                code: e?.code,
              };
            })}
          />
        )}
      </div>
    </PageTemplate>
  );
}

export default BookPage;
