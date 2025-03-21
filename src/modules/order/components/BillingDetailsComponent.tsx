import React, { useContext, useState } from "react";
import { Alert } from "antd";
import { MyButton, MyInput, MyModal } from "components";
import { AppIconType, IOrder, PaymentThrough, UserType } from "interfaces";
import { useAuthorization } from "hooks";
import { Form, Formik } from "formik";
import { getIconsHandler } from "utils";
import { OrderContext } from "../context";
import { CanPay, getEditableFields } from "../helpers";
import { WalletContext } from "context";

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
              amount: details?.payment?.totalFreightCharge,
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
                    Rs. {details?.payment?.totalFreightCharge}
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
  const { getDetailsHandler } = useContext(OrderContext);
  const onSubmit = async (values: any) => {
    await makeActivityPaymentHandler(
      {
        paymentThrough: values?.paymentThrough,
        activityId: values?._id,
      },
      {
        onSuccess: async () => {
          await getDetailsHandler(details?._id);
          setOpen(false);
        },
      },
    );
  };

  const totalPayableAmount = details?.payment?.totalFreightCharge;
  const availableBalanceInWallet = myWallet?.availableBalance;

  const canPayThroughWallet = totalPayableAmount <= availableBalanceInWallet;
  const RadioOnIcon = getIconsHandler(AppIconType.RADIO_ON);
  const RadioOffIcon = getIconsHandler(AppIconType.RADIO_OFF);
  return (
    <>
      {/*  remarks, proof of receipt*/}
      <MyButton
        block
        variant={"outlined"}
        onClick={() => setOpen(true)}
        name={`Pay Rs. ${details?.payment?.totalFreightCharge}`}
      />
      {isOpen && (
        <MyModal onCancel={() => setOpen(false)} title={""}>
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
                <Form className={"flex flex-col gap-4"}>
                  {/*Hyre  Wallet*/}
                  <div className={"flex flex-col gap-2"}>
                    <span className={"text-sm font-medium"}>
                      Use Hyre Wallet to pay Rs. {totalPayableAmount}
                    </span>
                    <div
                      className={`flex items-center justify-between border cursor-pointer ${canPayThroughWallet ? "cursor-not-allowed" : ""} ${isHyreWallet ? "border-black" : ""} rounded-md p-2`}
                      onClick={() => {
                        canPayThroughWallet &&
                          setFieldValue(
                            "paymentThrough",
                            PaymentThrough?.HYRE_WALLET,
                          );
                      }}
                    >
                      <div className={"flex flex-col"}>
                        <span className={"font-medium text-lg"}>
                          Hyre Wallet
                        </span>
                        <span className={"text-gray-500 text-xs"}>
                          Available Balance Rs.
                          {availableBalanceInWallet || "0"}
                        </span>
                      </div>
                      <div>
                        {isHyreWallet ? <RadioOnIcon /> : <RadioOffIcon />}
                      </div>
                    </div>
                  </div>{" "}
                  {/*Esewa  Wallet*/}
                  <div className={"flex flex-col gap-2"}>
                    <span className={"text-sm font-medium"}>
                      Use Esewa to pay Rs. {totalPayableAmount}
                    </span>
                    <div
                      className={`flex items-center justify-between border cursor-pointer ${isEsewaWallet ? "border-black" : ""} rounded-md p-2`}
                      onClick={() => {
                        canPayThroughWallet &&
                          setFieldValue("paymentThrough", PaymentThrough.ESEWA);
                      }}
                    >
                      <div className={"flex flex-col"}>
                        <span className={"font-medium text-lg"}>Esewa</span>
                      </div>
                      <div>
                        {isEsewaWallet ? <RadioOnIcon /> : <RadioOffIcon />}
                      </div>
                    </div>
                  </div>
                  <MyButton
                    name={`Pay Rs.${totalPayableAmount}`}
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
