import React, { useContext, useEffect, useMemo, useState } from "react";

import { PageTemplate } from "templates";
import { BookQueryTypeEnum } from "interfaces";
import { usePageQueryHook } from "hooks";

import { FilterComponent, TabComponent, TableComponent } from "components";

import { BookDataContext } from "../context";
import { BookReportColumns } from "../components";

function BookReportPage() {
  const {
    bookReports,
    isBookReportLoading,
    handlers: { getBookReportHandler },
  } = useContext(BookDataContext);
  const { from, to } = usePageQueryHook();
  const [activeTab, setActiveTab] = useState(BookQueryTypeEnum.ISSUE);
  const data = useMemo(() => {
    return bookReports || [];
  }, [bookReports, activeTab]);

  const query = useMemo(() => {
    let payload = {
      from,
      to,
    };
    if (activeTab === BookQueryTypeEnum.ISSUE) {
      payload["is_issued"] = true;
    } else if (activeTab === BookQueryTypeEnum.RETURN) {
      payload["is_returned"] = true;
    }
    return payload;
  }, [activeTab, from, to]);
  const tableColumn = BookReportColumns(activeTab);
  useEffect(() => {
    getBookReportHandler(query);
  }, [from, to, activeTab]);
  return (
    <PageTemplate
      title={"Book Report"}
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
            doSubmitOnChange: true,
            showInLineFilterButton: true,
            inputNumberColumns: 4,
          }}
        />
        <TabComponent
          tabs={[
            {
              title: "Issued",
              pathName: BookQueryTypeEnum.ISSUE,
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
            isLoading: isBookReportLoading,
          }}
          column={tableColumn}
          dataSource={data}
        />
      </div>
    </PageTemplate>
  );
}

export default BookReportPage;
