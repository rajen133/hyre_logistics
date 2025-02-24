import React, { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ParamsStringEnum,
  PurchaseOrderProductInterface,
  PurchaseOrderStatusEnum,
} from "interfaces";
import { ProductRequestContext } from "../context";
import { BoxModal, TableComponent, UserTableProfile } from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";
import { capitalizeAfterSpace, commaSeparator } from "utils";
import { getInventoryStatusColor } from "../helpers";
import moment from "moment/moment";
import { ProductNameComponent } from "../components";

function ProductRequestDetailsModal() {
  const {
    isDetailsLoading,
    details,
    handlers: { getDetailsHandler },
  } = useContext(ProductRequestContext);
  const {
    optionObjects: { usersOptionsObject },
  } = useContext(OptionContext);
  const navigate = useNavigate();
  const params = useParams<ParamsStringEnum>();
  const id = params.id;

  useEffect(() => {
    if (id) {
      getDetailsHandler(id);
    }
  }, [id]);

  const ProductDetails = {
    Status: (
      <div className={"flex items-center "}>
        <div
          style={{
            backgroundColor: getInventoryStatusColor(details?.status),
          }}
          className={`text-white px-3 py-1 text-[12px] rounded-full`}
        >
          {capitalizeAfterSpace(details?.status)}
        </div>
      </div>
    ),
    ...(details?.approved_at
      ? {
          [details?.status == PurchaseOrderStatusEnum.DECLINED
            ? "Declined At"
            : "Approved At"]: moment(details?.approved_at).format("YYYY-MM-DD"),
        }
      : {}),
    ...(details?.created_at
      ? { "Requested At": moment(details?.created_at).format("YYYY-MM-DD") }
      : {}),
    ...(details?.description ? { Remarks: details?.description } : {}),
    ...(details?.approved_by
      ? {
          [details?.status == PurchaseOrderStatusEnum.DECLINED
            ? "Declined by"
            : "Approved by"]: (
            <UserTableProfile
              details={{
                firstName: usersOptionsObject?.[details?.approved_by]?.name,
                role: usersOptionsObject?.[details?.approved_by]?.type,
              }}
            />
          ),
        }
      : {}),
    ...(details?.added_by
      ? {
          "Requested By": (
            <UserTableProfile
              details={{
                firstName: usersOptionsObject?.[details?.user_id]?.name,
                role: usersOptionsObject?.[details?.user_id]?.type,
              }}
            />
          ),
        }
      : {}),
  };

  const billingDetails = {
    Billable: details?.is_billable ? "Yes" : "No",
    ...(details?.is_billable
      ? {
          "Instant Billing": details?.instant_billing ? "Yes" : "No",
        }
      : {}),
  };
  return (
    <BoxModal
      closeHandler={() => {
        navigate(PageLinks.inventoryProductRequest.list);
      }}
      title={"Product Request Details"}
    >
      {isDetailsLoading ? (
        <span>Loading...</span>
      ) : (
        <div className={"flex flex-col gap-4 text-[14px] text-gray-500"}>
          <div>
            {Object.keys(ProductDetails)?.map((e, key) => {
              return (
                <div
                  className={"grid grid-cols-[150px_auto] items-center  py-2"}
                  key={key}
                >
                  <span>{e}</span>
                  <span className={"text-black"}>{ProductDetails?.[e]}</span>
                </div>
              );
            })}
          </div>

          {details?.status === PurchaseOrderStatusEnum.APPROVED && (
            <div className={"flex flex-col gap-1"}>
              <span className={"text-black font-displaySemiBold"}>
                Billing Information:
              </span>
              <div>
                {Object.keys(billingDetails)?.map((e, key) => {
                  return (
                    <div
                      className={
                        "grid grid-cols-[150px_auto] items-center  py-2"
                      }
                      key={key}
                    >
                      <span>{e}</span>
                      <span className={"text-black"}>
                        {billingDetails?.[e]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          <TableComponent
            column={[
              {
                title: "S.N.",
                render(renderData: PurchaseOrderProductInterface, index) {
                  return <span>{index + 1}.</span>;
                },
              },
              {
                title: "Product",
                render(renderData: PurchaseOrderProductInterface, index) {
                  return <ProductNameComponent id={renderData?.product_id} />;
                },
              },
              {
                title: "Qty.",
                render(renderData: PurchaseOrderProductInterface, index) {
                  return <span>{renderData?.quantity}</span>;
                },
              },
              {
                title: "Price/unit",
                render(renderData: PurchaseOrderProductInterface, index) {
                  return (
                    <span>
                      Rs. {commaSeparator(renderData?.price_per_unit)}
                    </span>
                  );
                },
              },
              {
                title: "Total",
                render(renderData: PurchaseOrderProductInterface, index) {
                  return <span>Rs. {commaSeparator(renderData?.price)}</span>;
                },
              },
            ]}
            dataSource={details?.product_request}
          />
          {details?.is_billable && (
            <div className={"flex flex-col gap-2"}>
              <span className={"text-black font-displaySemiBold"}>Invoice</span>
              <div className={"text-center"}>No invoice available</div>
            </div>
          )}
        </div>
      )}
    </BoxModal>
  );
}

export default ProductRequestDetailsModal;
