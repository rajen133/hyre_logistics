import React from "react";
import { Alert } from "antd";
import { MyButton } from "components";
import { IOrder, UserType } from "interfaces";
import { useAuthorization } from "hooks";

function BillingDetailsComponent({ details }: { details: IOrder }) {
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;

  const canPay = isUser;
  const showPaymentInfo = isUser;

  const VendorBillingDetails = {
    "Total Base Charge": details?.payment?.commission?.totalBaseCharge,
    "Commission on Weight": details?.payment?.commission?.commissionOnWeight,
    "Total Commission": details?.payment?.commission?.totalCommission,
    "Vendor Payment": details?.payment?.vendorPayment,
    "Hyre Payment": details?.payment?.hyrePayment,
    "Advance Settlement": details?.payment?.advanceSettlement,
  };
  return (
    <>
      {!isUser && (
        <div className={"flex flex-col gap-2 bg-white p-2"}>
          <div className={"flex flex-col gap-1 text-sm"}>
            {Object.keys(VendorBillingDetails)?.map((Key) => {
              const Value = VendorBillingDetails[Key];
              return (
                <div className={"grid grid-cols-[auto_100px]"} key={Key}>
                  <span className={"text-gray-500"}>{Key}</span>
                  <span>Rs. {Value}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <div
        className={`flex flex-col gap-2  p-3 bg-white text-gray-500 text-sm`}
      >
        <div className={"grid grid-cols-[auto_100px]"}>
          <span className={""}>Total Packages</span>
          <span>{details?.payment?.totalPackages}</span>
        </div>
        <div className={"grid grid-cols-[auto_100px]"}>
          <span className={""}>Total Chargeable Weight</span>
          <span>{details?.totalChargeableWeight}kg.</span>
        </div>
        <div className={"grid grid-cols-[auto_100px] border-t pt-2"}>
          <span className={""}>Base charge</span>
          <span>Rs. {details?.payment?.baseCharge}</span>
        </div>
        <div className={"grid grid-cols-[auto_100px] pb-2"}>
          <span>Freight charge</span>
          <span>Rs. {details?.payment?.freightCharge}</span>
        </div>
        <div
          className={"grid grid-cols-[auto_100px] border-t py-2 text-primary"}
        >
          <span>Total freight charge</span>
          <span>Rs. {details?.payment?.totalFreightCharge}</span>
        </div>
        {showPaymentInfo && (
          <Alert
            message="Payment info"
            description={
              "Price depends on weight and delivery type. Weight must be verified by the vendor. Payment will be processed only after the request is accepted by the vendor."
            }
            type="info"
            showIcon
          />
        )}
        {canPay && <MyButton disabled htmlType={"submit"} name={"Pay now"} />}
        {!isUser && <MyButton variant={"outlined"} name={"Mark as Paid"} />}
      </div>
    </>
  );
}

export default BillingDetailsComponent;
