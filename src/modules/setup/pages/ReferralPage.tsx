import React, { useContext, useEffect } from "react";
import { MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import { IReferral, ITableColumns } from "interfaces";
import { ReferralContext } from "../context";
import { useQueryParams } from "hooks";

function ReferralPage() {
  const { isLoading, lists, getListHandler } = useContext(ReferralContext);
  const { isActiveList } = useQueryParams();

  const fetchHandler = async () => {
    await getListHandler({
      toggleStatus: isActiveList ? "on" : "off",
    });
  };
  useEffect(() => {
    (async () => {
      await fetchHandler();
    })();
  }, [isActiveList]);

  const TableColumns: ITableColumns<IReferral>[] = [
    {
      title: "S.N.",
      render: (value, record, index) => {
        return `${index + 1}.`;
      },
    },
    {
      title: "Name",
      dataIndex: "name",
    },
  ];
  return (
    <PageTemplate backLink={PageLinks.dashboard.list} title={"Referral"}>
      <div>
        <MyTable
          isLoading={isLoading}
          columns={TableColumns}
          data={lists?.docs}
        />
      </div>
    </PageTemplate>
  );
}

export default ReferralPage;
