import React, { useContext, useEffect } from "react";
import { Form, Formik } from "formik";

import { MyButton, MyInput } from "components";
import {
  AppIconType,
  CouponDiscountTypeEnum,
  CouponStatusEnum,
  IOrder,
  PackageStatusEnum,
} from "interfaces";
import { OptionContext } from "context";
import { useAuthorization } from "hooks";
import { getIconsHandler } from "utils";
import moment from "moment";

import { ActivityContext } from "../../context";

type CouponFormValues = {
  coupon: string;
};

export const ApplyCouponForm = ({
  details,
  activityId,
}: {
  details: IOrder;
  activityId: string;
}) => {
  const DiscountIcon = getIconsHandler(AppIconType.DISCOUNT);
  const CloseIcon = getIconsHandler(AppIconType.CLOSE);
  const {
    handlers: { getCouponOptions },
    options: { coupons },
  } = useContext(OptionContext);
  const activityContext = useContext(ActivityContext);
  const { isUser } = useAuthorization();

  const onSubmit = async (values: CouponFormValues) => {
    if (!values?.coupon) return;
    await activityContext.applyCouponHandler(activityId, values?.coupon, {
      onSuccess: async () => {
        await activityContext.getDetailsHandler(activityId);
      },
    });
  };

  const onRevokeHandler = async () => {
    await activityContext.revokeCouponHandler(activityId, {
      onSuccess: async () => {
        await activityContext.getDetailsHandler(activityId);
      },
    });
  };

  useEffect(() => {
    if (!isUser) return;
    void getCouponOptions({
      toggleStatus: "on",
      status: CouponStatusEnum.ACTIVE,
      page: 1,
      pageSize: 100,
    });
  }, [getCouponOptions, isUser]);

  if (details?.payment?.appliedCouponId?.code) {
    return (
      <div className={"flex items-center justify-between p-4 rounded-3xl bg-white"}>
        <div className={"flex items-center gap-1"}>
          <DiscountIcon className={"text-2xl text-success"} />
          <span className={"text-sm"}>Coupon applied</span>
        </div>
        <div className={"flex items-center gap-2"}>
          <span className={"uppercase text-sm font-medium"}>
            {details?.payment?.appliedCouponId?.code}
          </span>
          {isUser && (
            <CloseIcon
              onClick={() => void onRevokeHandler()}
              className={"cursor-pointer text-gray-500"}
            />
          )}
        </div>
      </div>
    );
  }

  if (!isUser || details?.payment?.hasPaid || details?.status === PackageStatusEnum.CANCELLED) {
    return <></>;
  }

  const applicableCoupon = coupons?.filter(
    (coupon) =>
      coupon?.service === details?.vendor?.service &&
      (coupon?.forAllVendorUnderService ||
        coupon?.vendor?.some((entry) => entry?._id === details?.vendor?._id))
  );

  return (
    <Formik<CouponFormValues> initialValues={{ coupon: "" }} onSubmit={onSubmit}>
      {({ setFieldValue, handleSubmit }) => {
        const onSelectCoupon = async (code: string) => {
          await setFieldValue("coupon", code);
          void handleSubmit();
        };

        return (
          <Form className={"flex flex-col gap-2 bg-white p-4 rounded-3xl w-full"}>
            <span className={"text-base font-semibold"}>Apply Promo</span>
            <div className={"bg-white grid grid-cols-[auto_80px] gap-2"}>
              <MyInput name={"coupon"} placeholder={"Coupon code"} />
              <MyButton
                htmlType={"submit"}
                type={"default"}
                color={"default"}
                name={"Apply"}
                variant={"solid"}
              />
            </div>
            <div className={"flex items-center flex-wrap gap-2  w-full"}>
              {applicableCoupon?.map((coupon) => (
                <div
                  onClick={() => void onSelectCoupon(coupon?.code)}
                  key={coupon?._id}
                  className={
                    "flex flex-col text-xs min-w-[200px] bg-ash-50 rounded-md p-1 px-2 cursor-pointer"
                  }
                >
                  <div className={"flex items-center gap-2"}>
                    <div className={"w-3 h-3  border-2 border-gray-500 rounded-full"}></div>
                    <span className={"uppercase text-sm font-medium"}>{coupon?.code}</span>
                  </div>
                  <span className={"text-ash-400"}>
                    {[
                      coupon?.discountType == CouponDiscountTypeEnum.FLAT && "Rs.",
                      coupon?.discount,
                      coupon?.discountType == CouponDiscountTypeEnum.PERCENTAGE && "%",
                      "discount",
                      coupon?.condition?.minimumSpendCondition > 0 &&
                        `for minimum order of Rs.${coupon?.condition?.minimumSpendCondition}`,
                    ]
                      ?.filter((item) => item)
                      ?.join(" ")}
                  </span>
                  <span className={"text-ash-400"}>
                    Valid till {moment(coupon?.validUntil).format("MMM DD, YYYY")}
                  </span>
                </div>
              ))}
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};
