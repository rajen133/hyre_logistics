import React, { useContext } from "react";
import { OptionContext, useAppContext } from "context";
import moment from "moment";
import { MyButton } from "components";
import { CouponDiscountTypeEnum } from "interfaces";

function CouponComponent() {
  const {
    options: { coupons },
  } = useContext(OptionContext);
  const {
    handler: { setSuccess },
  } = useAppContext();
  const handlerCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setSuccess("Coupon copied!");
  };
  return (
    <div className={"mt-4 flex flex-col gap-2"}>
      {coupons?.map((coupon, key) => {
        return (
          <div
            className={
              "rounded-md shadow-sm grid grid-cols-[150px_auto] gap-5 p-2 divide-x divide-red-500 border border-red-400 text-xs"
            }
          >
            <div className={"flex flex-col gap-2 items-center justify-center"}>
              <span className={"font-bold text-xl text-red-500 uppercase"}>
                {coupon?.discountType == CouponDiscountTypeEnum.FLAT && "Rs."}{" "}
                {coupon?.discount}{" "}
                {coupon?.discountType == CouponDiscountTypeEnum.PERCENTAGE &&
                  "%"}{" "}
                off
              </span>
              {coupon?.condition?.onlyOnFirstOrder ? (
                <span>On your first order</span>
              ) : (
                <span>
                  Min. send Rs.{coupon?.condition?.minimumSpendCondition}
                </span>
              )}
            </div>
            <div className={"flex flex-col justify-between pl-5"}>
              <span className={"text-xl font-medium"}>{coupon?.title}</span>
              <div className={"flex items-center justify-between"}>
                <span className={"text-gray-500"}>
                  Valid till {moment(coupon?.validUntil)?.format("DD/MM/YYYY")}
                </span>
                <MyButton
                  onClick={() => handlerCopy(coupon?.code)}
                  color={"red"}
                  variant={"dashed"}
                  name={coupon?.code?.toUpperCase()}
                  size={"middle"}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CouponComponent;
