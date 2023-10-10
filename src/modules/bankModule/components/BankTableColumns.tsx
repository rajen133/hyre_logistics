import React, { useContext } from "react";
import { BankInterface, TableColumnInterface } from "interfaces";
import { BankContext } from "../context";
import { MyMoreOptionButton } from "components";
import { PageLinks } from "routes";
import { useNavigate } from "react-router-dom";

function BankTableColumns(): TableColumnInterface<BankInterface>[] {
  const navigate = useNavigate();
  const {
    handlers: { deleteBankHandler, getBanksHandler },
  } = useContext(BankContext);
  return [
    {
      title: "S.N",
      render(renderData, key) {
        return <span>{key + 1}.</span>;
      },
    },
    {
      title: "Name",
      render(renderData) {
        return <span>{renderData?.name}</span>;
      },
    },
    {
      title: "Code",
      render(renderData) {
        return <span>{renderData?.code}</span>;
      },
    },
    {
      title: "Action",
      render(renderData) {
        return (
          <MyMoreOptionButton
            options={[
              {
                name: "Edit",
                handler() {
                  navigate(PageLinks.bank.editBank(renderData?.id));
                },
              },
              {
                name: "Delete",
                handler() {
                  deleteBankHandler(renderData?.id, {
                    onSuccess(payload?: any): any {
                      getBanksHandler();
                    },
                  });
                },
              },
            ]}
          />
        );
      },
    },
  ];
}

export default BankTableColumns;
