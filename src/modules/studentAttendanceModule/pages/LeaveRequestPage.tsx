import React, { useContext, useEffect, useState } from "react";

import { PageTemplate } from "templates";
import { usePageQueryHook } from "hooks";
import { FilterComponent, TableComponent } from "components";

import { LeaveRequestContext } from "../context";
import { LeaveRequestDetailsModal } from "../modal";
import { LeaveRequestTableColumns } from "../components";

function LeaveRequestPage() {
  const {
    isLoading,
    lists,
    handlers: { getListsHandler },
  } = useContext(LeaveRequestContext);
  const { leave_request, date } = usePageQueryHook();
  const [activeRowModal, setActiveRowModal] = useState(null);
  const query = {
    all: false,
    status: leave_request,
    date,
  };
  useEffect(() => {
    getListsHandler(query);
  }, [date, leave_request]);

  const tableColumns = LeaveRequestTableColumns({
    openDetailsHandler(id: string) {
      setActiveRowModal(id);
    },
  });
  return (
    <PageTemplate title={"Leave Requests"}>
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{ haveLeaveRequestFilter: true, haveDateFilter: true }}
          configuration={{
            showInLineFilterButton: true,
            inputNumberColumns: 4,
          }}
        />
        <TableComponent
          onRowClickHandler={(index, data) => {
            setActiveRowModal(data?.id);
          }}
          column={tableColumns}
          loading={{ isLoading }}
          dataSource={lists}
        />
        {activeRowModal && (
          <LeaveRequestDetailsModal
            id={activeRowModal}
            closeHandler={() => setActiveRowModal(null)}
          />
        )}
      </div>
    </PageTemplate>
  );
}

export default LeaveRequestPage;
