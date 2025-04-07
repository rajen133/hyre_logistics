import React, { useContext, useState } from "react";
import { Alert } from "antd";
import { MyButton, MyInput, MyModal } from "components";
import {
  AppIconType,
  CouponDiscountTypeEnum,
  IOrder,
  PaymentThrough,
  UserType,
} from "interfaces";
import { useAuthorization } from "hooks";
import { Form, Formik } from "formik";
import { commaSeparator, getIconsHandler } from "utils";
import { OrderContext } from "../context";
import { CanPay, getEditableFields } from "../helpers";
import { WalletContext } from "context";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "constant";
import Esewa from "assets/esewa.png";

function BillingDetailsComponent({
  details,
  id,
}: {
  details: IOrder;
  id: string;
}) {
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;
  const { canAcceptCashPayment } = getEditableFields(details?.status);
  const CheckIcon = getIconsHandler(AppIconType.CHECK_CIRCLE);
  const canPay = CanPay(details) && isUser;
  const showPaymentInfo = isUser && !details?.payment?.hasPaid;

  const canReceiveCashPayment =
    canAcceptCashPayment &&
    currentRole === UserType.INTERNATIONAL_CARGO_VENDOR &&
    !details?.payment?.hasPaid &&
    details?.isSelfDrop;

  const VendorBillingDetails = {
    "Total Handling Charge": commaSeparator(
      details?.payment?.commission?.totalBaseCharge,
    ),
    "Commission on Weight": commaSeparator(
      details?.payment?.commission?.commissionOnWeight,
    ),
    "Total Commission": commaSeparator(
      details?.payment?.commission?.totalCommission,
    ),
    "Vendor Payment": commaSeparator(details?.payment?.vendorPayment),
    "Aggregator Charge": commaSeparator(details?.payment?.hyrePayment),
  };

  const discountAmount = () => {
    let total = details?.payment?.baseCharge + details?.payment?.freightCharge;
    details?.charges?.forEach((e) => {
      total += e?.amount;
    });
    const discountValue = details?.payment?.appliedCouponId?.discount;
    const discountType = details?.payment?.appliedCouponId?.discountType;

    return discountType === CouponDiscountTypeEnum.PERCENTAGE
      ? total * (discountValue / 100)
      : discountValue || 0;
  };
  const chargesObject = Object.fromEntries(
    (details?.charges || []).map((e) => [
      e?.title,
      <span>Rs. {commaSeparator(e?.amount)}</span>,
    ]),
  );

  const BillDetails = {
    "Handling Charge": (
      <span>Rs. {commaSeparator(details?.payment?.baseCharge)}</span>
    ),
    "Freight Charge": (
      <span>Rs. {commaSeparator(details?.payment?.freightCharge)}</span>
    ),
    ...chargesObject,
    "Discount Amount": (
      <span className={"text-red-500"}>
        Rs. {commaSeparator(discountAmount())}
      </span>
    ),
  };

  return (
    <>
      {!isUser && (
        <div className={"flex flex-col gap-2 bg-white p-2 rounded-md"}>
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
        className={`flex flex-col gap-2  p-3 bg-white text-gray-500 text-sm  rounded-md`}
      >
        {Object.keys(BillDetails)?.map((e) => {
          return (
            <div key={e} className={"grid grid-cols-[auto_100px]"}>
              <span className={""}>{e}</span>
              {BillDetails?.[e]}
            </div>
          );
        })}
        <div
          className={"grid grid-cols-[auto_100px] border-t py-2 text-primary"}
        >
          <span>Total Amount</span>
          <span>Rs. {commaSeparator(details?.payment?.orderAmount)}</span>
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
        {canPay && <WalletPayment details={details} activityId={id} />}
        {canReceiveCashPayment && <ReceiveCashPayment details={details} />}
      </div>

      {details?.payment?.hasPaid && (
        <div className={"flex items-center gap-1 text-sm text-gray-500"}>
          <CheckIcon className={"text-green-500 text-[18px]"} />
          <span>Payment {isUser ? "Done." : "Received."}</span>
        </div>
      )}
    </>
  );
}

const ReceiveCashPayment = ({ details }: { details: IOrder }) => {
  const [isOpen, setOpen] = useState(false);
  const CheckIcon = getIconsHandler(AppIconType.CHECK);
  const { receiveCashPayment, getDetailsHandler } = useContext(OrderContext);
  const onSubmit = async (values: any) => {
    await receiveCashPayment(values, {
      onSuccess: async () => {
        await getDetailsHandler(details?._id);
      },
    });
  };
  return (
    <div>
      {/*  remarks, proof of receipt*/}
      <MyButton
        block
        variant={"outlined"}
        onClick={() => setOpen(true)}
        name={"Receive cash payment"}
      />
      {isOpen && (
        <MyModal onCancel={() => setOpen(false)} title={"Confirm payment"}>
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={{
              _id: details?._id,
              amount: details?.payment?.orderAmount,
              remarks: "",
              proofOfReceipt: [],
            }}
          >
            <Form className={"flex flex-col gap-2"}>
              <div className={"flex flex-col items-center gap-2"}>
                <div
                  className={"bg-green-500 text-white p-5 rounded-full text-lg"}
                >
                  <CheckIcon />
                </div>
                <div className={"flex flex-col  text-center"}>
                  <span className={"text-sm text-gray-500"}>
                    Total payment received
                  </span>
                  <span className={"text-lg font-bold"}>
                    Rs. {details?.payment?.orderAmount}
                  </span>
                </div>
              </div>
              <MyInput
                inputType={"text-area"}
                name={"remarks"}
                label={"Remarks"}
                placeholder={"Enter remarks"}
              />
              <MyButton name={"Confirm"} htmlType={"submit"} />
            </Form>
          </Formik>
        </MyModal>
      )}
    </div>
  );
};

const WalletPayment = ({
  details,
  activityId,
}: {
  details: IOrder;
  activityId: string;
}) => {
  const [isOpen, setOpen] = useState(false);
  const { myWallet, makeActivityPaymentHandler } = useContext(WalletContext);
  const navigate = useNavigate();
  const onSubmit = async (values: any) => {
    await makeActivityPaymentHandler(
      {
        paymentThrough: values?.paymentThrough,
        activityId: values?._id,
      },
      {
        onSuccess: async (res) => {
          navigate(
            PageLinks.wallet.paymentStatus({
              id: res?._id,
              message: res?.message,
              status: 1,
            }),
          );
        },
        onError: async (res) => {
          navigate(
            PageLinks.wallet.paymentStatus({
              message: res?.message,
              status: 0,
            }),
          );
        },
      },
    );
  };

  const totalPayableAmount = details?.payment?.orderAmount;
  const availableBalanceInWallet = myWallet?.availableBalance;

  const canPayThroughWallet = totalPayableAmount <= availableBalanceInWallet;
  const RadioOnIcon = getIconsHandler(AppIconType.RADIO_ON);
  const RadioOffIcon = getIconsHandler(AppIconType.RADIO_OFF);
  const WalletIcon = getIconsHandler(AppIconType.WALLET);
  return (
    <>
      {/*  remarks, proof of receipt*/}
      <MyButton
        block
        variant={"outlined"}
        onClick={() => setOpen(true)}
        name={`Pay Rs. ${commaSeparator(details?.payment?.orderAmount)}`}
      />
      {isOpen && (
        <MyModal onCancel={() => setOpen(false)} title={"Proceed to pay"}>
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={{
              _id: activityId,
              paymentThrough: canPayThroughWallet
                ? PaymentThrough.HYRE_WALLET
                : PaymentThrough.ESEWA,
            }}
          >
            {({ values, setFieldValue }) => {
              const selectedMedium = values?.paymentThrough;
              const isHyreWallet =
                selectedMedium === PaymentThrough.HYRE_WALLET;
              const isEsewaWallet = selectedMedium === PaymentThrough.ESEWA;
              return (
                <Form className={"flex flex-col gap-4 mt-5"}>
                  {/*Hyre  Wallet*/}
                  <div className={"flex flex-col gap-2 "}>
                    <span className={"text-xs "}>
                      Use Hyre Wallet to pay Rs.{" "}
                      {commaSeparator(totalPayableAmount)}
                    </span>
                    <div
                      className={`flex items-center justify-between border-2 cursor-pointer ${canPayThroughWallet ? "cursor-not-allowed" : ""} ${isHyreWallet ? "border-blue-500" : ""} rounded-md p-2`}
                      onClick={() => {
                        canPayThroughWallet &&
                          setFieldValue(
                            "paymentThrough",
                            PaymentThrough?.HYRE_WALLET,
                          );
                      }}
                    >
                      <div className={"flex flex-col"}>
                        <div
                          className={`flex items-center gap-2 font-medium  text-lg`}
                        >
                          <WalletIcon className={"text-black"} />{" "}
                          <span> Hyre Wallet</span>
                        </div>
                        <span className={"text-gray-500 text-xs"}>
                          Available Balance Rs.
                          {commaSeparator(availableBalanceInWallet) || "0"}
                        </span>
                      </div>
                      <div className={"text-lg"}>
                        {isHyreWallet ? (
                          <RadioOnIcon className={"text-blue-500"} />
                        ) : (
                          <RadioOffIcon />
                        )}
                      </div>
                    </div>
                  </div>{" "}
                  {/*Esewa  Wallet*/}
                  <div className={"flex flex-col gap-2"}>
                    <span className={"text-xs"}>
                      Use Esewa to pay Rs. {commaSeparator(totalPayableAmount)}
                    </span>
                    <div
                      className={`flex items-center justify-between border-2 cursor-pointer ${isEsewaWallet ? "border-blue-500" : ""} rounded-md p-2`}
                      onClick={() => {
                        canPayThroughWallet &&
                          setFieldValue("paymentThrough", PaymentThrough.ESEWA);
                      }}
                    >
                      <div className={"flex gap-2 items-center"}>
                        <img
                          src={Esewa}
                          alt={"esewa"}
                          className={"w-[30px] object-contain"}
                        />
                        <span className={"font-medium text-lg"}>Esewa</span>
                      </div>
                      <div className={"text-lg"}>
                        {isEsewaWallet ? (
                          <RadioOnIcon className={"text-blue-500"} />
                        ) : (
                          <RadioOffIcon />
                        )}
                      </div>
                    </div>
                  </div>
                  <MyButton
                    name={`Pay Rs.${commaSeparator(totalPayableAmount)}`}
                    htmlType={"submit"}
                  />
                </Form>
              );
            }}
          </Formik>
        </MyModal>
      )}
    </>
  );
};

export default BillingDetailsComponent;
