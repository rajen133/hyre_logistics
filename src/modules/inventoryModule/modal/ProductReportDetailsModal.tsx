import React from "react";
import {
  InventoryReportApiInterface,
  InventoryReportInterface,
} from "interfaces";
import { BoxModal, TableComponent } from "components";
import { ProductNameComponent } from "../components";
import moment from "moment";
import { commaSeparator } from "utils";

function ProductReportDetailsModal({
  report,
  closeHandler,
}: {
  report: InventoryReportInterface;
  closeHandler: () => any;
}) {
  const productDetails = {
    "Opening Stock": report?.opening,
    "Stock In": report?.in,
    "Stock Out": report?.out,
    "Closing Stock": report?.balance,
  };

  return (
    <BoxModal
      position={"right"}
      closeHandler={() => {
        closeHandler();
      }}
      title={"Product Report"}
    >
      <div className={"flex flex-col gap-4 text-[14px]"}>
        <ProductNameComponent id={report?.product?.id} />
        <table className={"border border-collapse"}>
          <tbody>
            <tr>
              {Object.keys(productDetails)?.map((e, key) => {
                return (
                  <td key={key} className={"border border-collapse py-2"}>
                    <div className={"flex flex-col items-center"} key={key}>
                      <span className={"font-displaySemiBold"}>
                        {productDetails?.[e]}
                      </span>
                      <span className={"text-[12px]"}>{e}</span>
                    </div>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
        <div className={"flex flex-col gap-2"}>
          <span className={"font-displaySemiBold"}>Stock In</span>
          <TableComponent
            column={[
              {
                title: "Date",
                render(renderData: InventoryReportApiInterface) {
                  return (
                    <span>
                      {renderData?.date
                        ? moment(renderData?.date).format("YYYY-MM-DD")
                        : ""}
                    </span>
                  );
                },
              },
              {
                title: "Qty.",
                render(renderData: InventoryReportApiInterface) {
                  return <span>{renderData?.quantity}</span>;
                },
              },
              {
                title: "Price / unit",
                render(renderData: InventoryReportApiInterface) {
                  return (
                    <span>
                      Rs.{" "}
                      {commaSeparator(
                        renderData?.amount / renderData?.quantity || 0,
                      )}
                    </span>
                  );
                },
              },
              {
                title: "Amount",
                render(renderData: InventoryReportApiInterface) {
                  return <span>Rs. {commaSeparator(renderData?.amount)}</span>;
                },
              },
            ]}
            dataSource={report?.stockIn}
          />
        </div>{" "}
        <div className={"flex flex-col gap-2"}>
          <span className={"font-displaySemiBold"}>Stock Out</span>
          <TableComponent
            column={[
              {
                title: "Date",
                render(renderData: InventoryReportApiInterface) {
                  return (
                    <span>
                      {renderData?.date
                        ? moment(renderData?.date).format("YYYY-MM-DD")
                        : ""}
                    </span>
                  );
                },
              },
              {
                title: "Qty.",
                render(renderData: InventoryReportApiInterface) {
                  return <span>{renderData?.quantity}</span>;
                },
              },
              {
                title: "Price / unit",
                render(renderData: InventoryReportApiInterface) {
                  return (
                    <span>
                      Rs.{" "}
                      {commaSeparator(
                        renderData?.amount / renderData?.quantity || 0,
                      )}
                    </span>
                  );
                },
              },
              {
                title: "Price",
                render(renderData: InventoryReportApiInterface) {
                  return <span>Rs. {commaSeparator(renderData?.amount)}</span>;
                },
              },
            ]}
            dataSource={report?.stockOut}
          />
        </div>
      </div>
    </BoxModal>
  );
}

export default ProductReportDetailsModal;
