import React, { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ParamsStringEnum } from "interfaces";
import { ProductRequestContext } from "../context";
import { BoxModal } from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";
import { capitalizeAfterSpace } from "utils";

function ProductRequestDetailsModal() {
  const {
    isDetailsLoading,
    details,
    handlers: { getDetailsHandler },
  } = useContext(ProductRequestContext);
  const {
    optionObjects: { usersOptionsObject, inventoryProductOptionsObject },
  } = useContext(OptionContext);
  const navigate = useNavigate();
  const params = useParams<ParamsStringEnum>();
  const id = params.id;

  useEffect(() => {
    if (id) {
      getDetailsHandler(id);
    }
  }, [id]);

  const productDetails = {
    User: usersOptionsObject?.[details?.user_id]?.name,
    Product: inventoryProductOptionsObject?.[details?.product_id]?.name,
    Status: capitalizeAfterSpace(details?.status),
  };
  const pricingDetails = {
    "Price Per Unit": details?.price_per_unit,
    Quantity: details?.qty,
    "Total Amount": details?.total_amount,
    Price: details?.price,
  };
  const billingDetails = {
    "Is Billable": details?.is_billable ? "Yes" : "No",
    "Instant Billing": details?.instant_billing ? "Yes" : "No",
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
            {Object.keys(productDetails)?.map((e, key) => {
              return (
                <div
                  className={"grid grid-cols-[150px_auto]  border-b py-1"}
                  key={key}
                >
                  <span>{e}</span>
                  <span>{productDetails?.[e]}</span>
                </div>
              );
            })}
          </div>

          <div className={"flex flex-col gap-1"}>
            <span className={"text-black font-displaySemiBold"}>
              Pricing Information:
            </span>
            <div>
              {Object.keys(pricingDetails)?.map((e, key) => {
                return (
                  <div
                    className={"grid grid-cols-[150px_auto]  border-b py-1"}
                    key={key}
                  >
                    <span>{e}</span>
                    <span>Rs. {pricingDetails?.[e]}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className={"flex flex-col gap-1"}>
            <span className={"text-black font-displaySemiBold"}>
              Billing Information:
            </span>
            <div>
              {Object.keys(billingDetails)?.map((e, key) => {
                return (
                  <div
                    className={"grid grid-cols-[150px_auto]  border-b py-1"}
                    key={key}
                  >
                    <span>{e}</span>
                    <span>{billingDetails?.[e]}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className={"flex flex-col gap-2"}>
            <span className={"text-black font-displaySemiBold"}>Invoice</span>
            <div className={"text-center"}>No invoice available</div>
          </div>
        </div>
      )}
    </BoxModal>
  );
}

export default ProductRequestDetailsModal;
