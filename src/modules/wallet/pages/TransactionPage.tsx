import React, { useContext, useEffect } from "react";
import { MyButton, MyTable, PageTemplate } from "components";
import { PageLinks } from "constant";
import { ITableColumns, ITransaction } from "interfaces";
import { TransactionContext } from "../context";
import moment from "moment";
import { Outlet, useNavigate } from "react-router-dom";

function TransactionPage() {
  const { isLoading, lists, getListHandler } = useContext(TransactionContext);
  const navigate = useNavigate();
  const fetchHandler = async () => {
    await getListHandler({});
  };
  useEffect(() => {
    (async () => {
      await fetchHandler();
    })();
  }, []);

  const TableColumns: ITableColumns<ITransaction>[] = [
    {
      title: "Transaction ID",
      render: (value, record) => {
        return record?.transactionID;
      },
    },
    {
      title: "Date",
      render: (value, record) => {
        return moment(record?.updatedAt).format("YYYY-MM-DD hh:mm A");
      },
    },
    {
      title: "Type",
      render: (value, record) => {
        return record?.transactionType;
      },
    },
    // {
    //   title: "Category",
    //   render: (value, record) => {
    //     return record?.transactionCategory;
    //   },
    // },
    {
      title: "Amount",
      render: (value, record) => {
        return `Rs. ${record?.amount}`;
      },
    },
    {
      title: "Main Balance",
      render: (value, record) => {
        return `Rs.${record?.atm?.mainBalance}`;
      },
    },
    {
      title: "Status",
      render: (value, record) => {
        return record?.transactionStatus;
      },
    },
    // {
    //   title: "Settlement",
    //   render: (value, record) => {
    //     return record?.settlementStatus;
    //   },
    // },
    {
      title: "",
      render: (value, record) => {
        return (
          <MyButton
            size={"middle"}
            variant={"outlined"}
            name={"View"}
            onClick={() =>
              navigate(PageLinks.wallet.transactionDetails(record?._id))
            }
          />
        );
      },
    },
  ];
  return (
    <PageTemplate backLink={PageLinks.dashboard.list} title={"Transactions"}>
      <>
        <MyTable
          isLoading={isLoading}
          columns={TableColumns}
          data={lists?.docs}
        />
        <Outlet />
      </>
    </PageTemplate>
  );
}

export default TransactionPage;
