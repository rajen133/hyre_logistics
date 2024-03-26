import React, { useContext, useEffect, useMemo, useState } from "react";

import { PageTemplate } from "templates";
import { BookQueryTypeEnum } from "interfaces";
import { usePageQueryHook } from "hooks";

import { FilterComponent, TabComponent, TableComponent } from "components";

import { BookDataContext } from "../context";
import { MyBookListColumns } from "../components";

function MyBookPage() {
  const {
    myBookLists,
    isMyBookListLoading,
    handlers: { getMyBookListsHandler },
  } = useContext(BookDataContext);
  const { from, to } = usePageQueryHook();
  const [activeTab, setActiveTab] = useState(BookQueryTypeEnum.BORROWER);
  const data = useMemo(() => {
    return myBookLists?.[activeTab] || [];
  }, [myBookLists, activeTab]);
  const query = {
    borrower: true,
    reservation: true,
    active: false,
    from,
    to,
  };
  const tableColumn = MyBookListColumns(activeTab);
  useEffect(() => {
    getMyBookListsHandler(query);
  }, [from, to]);
  return (
    <PageTemplate
      title={"My Book"}
      breadcrumb={[
        {
          name: "Library",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            haveFromToDateFilter: true,
          }}
          configuration={{
            showInLineFilterButton: true,
            inputNumberColumns: 4,
          }}
        />
        <TabComponent
          tabs={[
            {
              title: "Borrowed",
              pathName: BookQueryTypeEnum.BORROWER,
            },
            {
              title: "Reserved",
              pathName: BookQueryTypeEnum.RESERVATION,
            },
            {
              title: "Returned",
              pathName: BookQueryTypeEnum.RETURN,
            },
          ]}
          control={"state"}
          stateControl={{
            activeTab: activeTab,
            setActiveTabHandler(name: any) {
              setActiveTab(name);
            },
          }}
        />
        <TableComponent
          loading={{
            isLoading: isMyBookListLoading,
          }}
          column={tableColumn}
          dataSource={data}
        />
      </div>
    </PageTemplate>
  );
}

export default MyBookPage;
