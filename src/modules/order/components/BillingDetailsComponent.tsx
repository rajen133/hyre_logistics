import React, { useContext, useState } from "react";
import { Alert, Popover, Skeleton } from "antd";
import { MyButton, MyFile, MyInput, MyModal, ViewFile } from "components";
import {
  AppIconType,
  CouponDiscountTypeEnum,
  IFreightCharge,
  IOrder,
  IPackageCharge,
  PaymentThrough,
  UserType,
} from "interfaces";
import { useAuthorization, useHyreAnalytics } from "hooks";
import { Form, Formik } from "formik";
import { capitalizeFirstLetter, commaSeparator, getIconsHandler } from "utils";
import { CanPay, getEditableFields } from "../helpers";
import { WalletContext, OrderContext } from "context";
import { useNavigate } from "react-router-dom";
import { PageLinks } from "constant";
import Esewa from "assets/esewa.png";
import KhaltiIcon from "assets/khalti_icon.png";
import ConnectIpsLogo from "assets/connectips_logo.png";
import moment from "moment";
import { AiFillCloseCircle } from "react-icons/ai";

export const BillingAmountDetails = ({
  additionalCharge,
  charge,
  isLoading = false,
}: {
  additionalCharge: IPackageCharge[];
  charge: Partial<IFreightCharge>;
  isLoading?: boolean;
}) => {
  const AmountDetails = (() => {
    let subTotal = charge?.baseCharge + charge?.freightCharge;
    additionalCharge?.forEach((e) => {
      subTotal += e?.amount;
    });
    const discountValue = charge?.appliedCouponId?.discount;
    const discountType = charge?.appliedCouponId?.discountType;

    const discountAmount =
      charge?.couponDiscount !== null || charge?.couponDiscount !== undefined
        ? charge?.couponDiscount
        : discountType === CouponDiscountTypeEnum.PERCENTAGE
          ? subTotal * (discountValue / 100)
          : discountValue || 0;

    return {
      discountAmount: discountAmount || 0,
      subTotal: subTotal || 0,
    };
  })();

  const chargesObject = Object.fromEntries(
    (additionalCharge || [])
      ?.filter((e) => e?.amount)
      .map((e) => [e?.title, <span className={"text-right"}>Rs. {commaSeparator(e?.amount)}</span>])
  );

  const BillDetails = {
    "Handling Charge": (
      <span className={"text-right"}>Rs. {commaSeparator(charge?.baseCharge) || 0.0}</span>
    ),
    "Freight Charge": (
      <span className={"text-right"}>Rs. {commaSeparator(charge?.freightCharge) || 0.0}</span>
    ),
    ...chargesObject,
  };

  const AmountSkeleton = ({ width }: { width: string }) => (
    <span className="flex justify-end">
      <Skeleton.Button active size="small" shape="round" className={`!h-4 ${width}`} />
    </span>
  );

  return (
    <div className={"flex flex-col gap-2 text-sm text-gray-600"}>
      {Object.keys(BillDetails)?.map((e) => {
        return (
          <div key={e} className={"grid grid-cols-[1fr_auto] gap-3"}>
            <span className={""}>{e}</span>
            {isLoading ? <AmountSkeleton width="!w-24" /> : BillDetails?.[e]}
          </div>
        );
      })}
      <div
        className={
          "grid grid-cols-[1fr_auto] gap-3 border-t border-dashed border-ash-300 pt-2 text-gray-600"
        }
      >
        <span>Subtotal</span>
        {isLoading ? (
          <AmountSkeleton width="!w-24" />
        ) : (
          <span className={"text-right"}>Rs. {commaSeparator(AmountDetails?.subTotal)}</span>
        )}
      </div>{" "}
      <div className={"grid grid-cols-[1fr_auto] gap-3"}>
        <span className={""}>Discount</span>
        {isLoading ? (
          <AmountSkeleton width="!w-20" />
        ) : (
          <span className={"text-right"}>
            - Rs. {commaSeparator(AmountDetails?.discountAmount)}
          </span>
        )}
      </div>
      <div
        className={
          "grid grid-cols-[1fr_auto] gap-3 border-t-2 border-double border-ash-300 pt-2 text-sm font-semibold text-primary"
        }
      >
        <span className={""}>Net Amount</span>
        {isLoading ? (
          <AmountSkeleton width="!w-28" />
        ) : (
          <span className={"text-right"}>Rs. {commaSeparator(charge?.orderAmount || 0)}</span>
        )}
      </div>
    </div>
  );
};

function BillingDetailsComponent({ details, id }: { details: IOrder; id: string }) {
  const { currentRole } = useAuthorization();
  const isUser = currentRole === UserType.USER;
  const { canAcceptCashPayment } = getEditableFields(details?.status);
  const CheckIcon = getIconsHandler(AppIconType.CHECK_CIRCLE);
  const InfoIcon = getIconsHandler(AppIconType.INFO);
  const canPay = CanPay(details) && isUser;

  const canReceiveCashPayment =
    canAcceptCashPayment &&
    currentRole === UserType.INTERNATIONAL_CARGO_VENDOR &&
    !details?.payment?.hasPaid &&
    details?.isSelfDrop;

  const CommissionDetails = {
    "Commission on Handling Charge": commaSeparator(details?.payment?.commission?.totalBaseCharge),
    "Commission on Freight Charge": commaSeparator(
      details?.payment?.commission?.commissionOnWeight
    ),
    "Total Commission": commaSeparator(details?.payment?.commission?.totalCommission),
    "Vendor Payment": commaSeparator(details?.payment?.vendorPayment),
    "Aggregator Charge": commaSeparator(details?.payment?.hyrePayment),
  };

  return (
    <>
      <div className={`flex flex-col gap-4 rounded-3xl border border-ash-200 bg-white p-5 text-sm`}>
        {/*Title*/}
        <div className={"flex items-center justify-between"}>
          <span className={"text-base font-semibold text-primary sm:text-lg"}>Receipt</span>
          {!isUser && (
            <Popover
              content={
                <div className={"flex flex-col gap-1"}>
                  {Object.keys(CommissionDetails)?.map((Key) => {
                    const Value = CommissionDetails[Key];
                    return (
                      <div className={"grid grid-cols-[1fr_auto] gap-5 text-xs"} key={Key}>
                        <span>{Key}</span>
                        <span className={"text-right"}>Rs. {Value}</span>
                      </div>
                    );
                  })}
                </div>
              }
              title={"Commission Details"}
            >
              <div className={"flex cursor-pointer items-center gap-1 text-primary"}>
                <span className={"text-sm text-gray-500"}>Commission</span>
                <InfoIcon />
              </div>
            </Popover>
          )}
        </div>
        {/*Billing details*/}
        <BillingAmountDetails additionalCharge={details?.charges} charge={details?.payment} />
        {details?.payment?.hasPaid ? (
          <div
            className={
              "flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm"
            }
          >
            <CheckIcon className={"text-xl text-success"} />
            <div>
              <span className={"font-medium text-success"}>Payment successful</span>
              <div className={"flex flex-col gap-1"}>
                <div className={"flex flex-wrap items-center gap-2 text-xs"}>
                  <div>
                    {capitalizeFirstLetter(details?.payment?.paymentSource)} payment{" "}
                    {details?.payment?.remarks}
                  </div>
                  <div className={"text-ash-500"}>
                    {moment(details?.payment?.paidAt).format("DD MMM,YYYY hh:mm A")}
                  </div>
                </div>
                <div>
                  {details?.payment?.proofOfReceipt?.length > 0 && (
                    <ViewFile
                      className={"max-h-[60px] max-w-[60px] rounded-md"}
                      name={details?.payment?.proofOfReceipt}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            {!isUser || canPay ? (
              <div className={"flex items-center gap-1 text-base text-gray-500"}>
                Payment: <AiFillCloseCircle className={"text-red-500 text-xl"} />
                <span className={"text-red-500 text-base"}>Not paid</span>
              </div>
            ) : (
              <div
                className={"rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-500"}
              >
                *Displayed price is an estimate. Payment will be processed only after confirmed by
                vendor.
              </div>
            )}
          </div>
        )}
        {canPay && <WalletPayment details={details} activityId={id} />}
        {canReceiveCashPayment && <ReceiveCashPayment details={details} />}
      </div>
    </>
  );
}

const ReceiveCashPayment = ({ details }: { details: IOrder }) => {
  const [isOpen, setOpen] = useState(false);
  const CheckIcon = getIconsHandler(AppIconType.CHECK_CIRCLE);
  const { receiveCashPayment, getDetailsHandler } = useContext(OrderContext);
  const onSubmit = async (values: any) => {
    await receiveCashPayment(
      {
        ...values,
        proofOfReceipt: values?.proofOfReceipt ? [values?.proofOfReceipt] : [],
      },
      {
        onSuccess: async () => {
          await getDetailsHandler(details?._id);
        },
      }
    );
  };
  return (
    <div>
      {/*  remarks, proof of receipt*/}
      <MyButton
        block
        className={"rounded-full font-semibold"}
        color={"green"}
        onClick={() => setOpen(true)}
        name={"Receive cash payment"}
      />
      {isOpen && (
        <MyModal onCancel={() => setOpen(false)}>
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={{
              _id: details?._id,
              amount: details?.payment?.orderAmount,
              remarks: "",
              proofOfReceipt: "",
            }}
          >
            <Form className={"flex flex-col gap-2 mt-10"}>
              <div className={"flex flex-col items-center gap-2"}>
                <div className={"text-success  rounded-full text-3xl"}>
                  <CheckIcon />
                </div>
                <div className={"flex flex-col  text-center"}>
                  <span className={"text-sm"}>Total received payment</span>
                  <span className={"text-lg font-bold"}>
                    Rs. {commaSeparator(details?.payment?.orderAmount)}
                  </span>
                </div>
              </div>
              <MyInput
                inputType={"text-area"}
                name={"remarks"}
                label={"Remarks"}
                placeholder={"Enter remarks"}
              />
              <MyFile name={"proofOfReceipt"} label={"Payment Receipt"} />

              <MyButton name={"Confirm"} htmlType={"submit"} />
            </Form>
          </Formik>
        </MyModal>
      )}
    </div>
  );
};

const WalletPayment = ({ details, activityId }: { details: IOrder; activityId: string }) => {
  const [isOpen, setOpen] = useState(false);
  const { myWallet, makeActivityPaymentHandler } = useContext(WalletContext);
  const navigate = useNavigate();
  const { trackPaymentStarted, trackPaymentFailed } = useHyreAnalytics();
  const onSubmit = async (values: any) => {
    trackPaymentStarted({
      vendorId: details?.vendor?._id,
      sourceCountry: details?.sourceCountry,
      destinationCountry: details?.destinationCountry,
      orderId: activityId,
      paymentProvider: values?.paymentThrough,
      amount: details?.payment?.orderAmount,
    });

    await makeActivityPaymentHandler(
      {
        paymentThrough: values?.paymentThrough,
        activityId: values?._id,
      },
      {
        onSuccess: async (res) => {
          if (values?.paymentThrough === PaymentThrough.KHALTI) {
            const url = res?.config?.payment_url;

            if (!url) {
              trackPaymentFailed({
                vendorId: details?.vendor?._id,
                sourceCountry: details?.sourceCountry,
                destinationCountry: details?.destinationCountry,
                orderId: activityId,
                paymentProvider: values?.paymentThrough,
                errorCode: "payment_url_missing",
              });
              navigate(
                PageLinks.wallet.paymentStatus({
                  message: "Payment URL not found.",
                  status: 0,
                })
              );
              return;
            }

            setOpen(false);
            setTimeout(() => {
              window.location.href = url;
            }, 300);
            return;
          }

          navigate(
            PageLinks.wallet.paymentStatus({
              id: res?.transaction?._id,
              message: res?.message,
              status: 1,
            })
          );
        },
        onError: async (res) => {
          trackPaymentFailed({
            vendorId: details?.vendor?._id,
            sourceCountry: details?.sourceCountry,
            destinationCountry: details?.destinationCountry,
            orderId: activityId,
            paymentProvider: values?.paymentThrough,
            errorCode: res?.message || res?.data?.join(", "),
          });
          navigate(
            PageLinks.wallet.paymentStatus({
              message: res?.message,
              status: 0,
            })
          );
        },
      }
    );
  };

  const totalPayableAmount = details?.payment?.orderAmount;
  const availableBalanceInWallet = myWallet?.availableBalance;
  const requiresWalletOnly = Number(totalPayableAmount) < 10;

  const canPayThroughWallet = totalPayableAmount <= availableBalanceInWallet;
  const RadioOnIcon = getIconsHandler(AppIconType.RADIO_ON);
  const RadioOffIcon = getIconsHandler(AppIconType.RADIO_OFF);
  const WalletIcon = getIconsHandler(AppIconType.WALLET);
  const onlinePaymentOptions = [
    {
      alt: "connect ips",
      icon: ConnectIpsLogo,
      label: "Connect IPS",
      value: PaymentThrough.CONNECT_IPS,
    },
    {
      alt: "esewa",
      icon: Esewa,
      label: "Esewa",
      value: PaymentThrough.ESEWA,
    },
    {
      alt: "khalti",
      icon: KhaltiIcon,
      label: "Khalti",
      value: PaymentThrough.KHALTI,
    },
  ] as const;
  return (
    <>
      {/*  remarks, proof of receipt*/}
      <MyButton
        block
        className={"rounded-full font-semibold"}
        variant={"solid"}
        color={"green"}
        onClick={() => setOpen(true)}
        name={`Pay Rs.${commaSeparator(details?.payment?.orderAmount)}`}
      />
      {isOpen && (
        <MyModal onCancel={() => setOpen(false)} title={"Proceed to pay"}>
          <Formik
            enableReinitialize
            onSubmit={onSubmit}
            initialValues={{
              _id: activityId,
              paymentThrough:
                requiresWalletOnly || canPayThroughWallet
                  ? PaymentThrough.HYRE_WALLET
                  : PaymentThrough.ESEWA,
            }}
          >
            {({ values, setFieldValue }) => {
              const selectedMedium = values?.paymentThrough;
              const isHyreWallet = selectedMedium === PaymentThrough.HYRE_WALLET;
              return (
                <Form className={"mt-5 flex flex-col gap-4"}>
                  {/*Hyre  Wallet*/}
                  <div className={"flex flex-col gap-2 "}>
                    <span className={"text-xs text-gray-500"}>
                      Use Hyre Wallet to pay Rs. {commaSeparator(totalPayableAmount)}
                    </span>
                    <div
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-3 ${
                        canPayThroughWallet ? "cursor-not-allowed" : ""
                      } ${isHyreWallet ? "border-primary bg-ash-50" : "border-ash-200"}`}
                      onClick={() => {
                        canPayThroughWallet &&
                          setFieldValue("paymentThrough", PaymentThrough?.HYRE_WALLET);
                      }}
                    >
                      <div className={"flex flex-col"}>
                        <div className={`flex items-center gap-2 text-lg font-medium`}>
                          <WalletIcon className={"text-black"} /> <span> Hyre Wallet</span>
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
                  {/*Online payment*/}
                  <div className={"flex flex-col gap-2"}>
                    <span className={"text-xs text-gray-500"}>
                      Use online payment to pay Rs. {commaSeparator(totalPayableAmount)}
                    </span>
                    {requiresWalletOnly ? (
                      <div
                        className={
                          "rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800"
                        }
                      >
                        Amounts below Rs. 10 cannot be paid via eSewa, Khalti, or ConnectIPS. Please
                        use Hyre Wallet for this payment.
                      </div>
                    ) : null}
                    {onlinePaymentOptions.map((option) => {
                      const isSelected = selectedMedium === option.value;
                      const isDisabled = requiresWalletOnly;

                      return (
                        <div
                          key={option.value}
                          className={`flex items-center justify-between rounded-xl border p-3 ${
                            isDisabled
                              ? "cursor-not-allowed border-ash-100 bg-ash-50 opacity-60"
                              : "cursor-pointer"
                          } ${isSelected ? "border-primary bg-ash-50" : "border-ash-200"}`}
                          onClick={() => {
                            if (isDisabled) return;
                            setFieldValue("paymentThrough", option.value);
                          }}
                        >
                          <div className={"flex gap-2 items-center"}>
                            <img
                              src={option.icon}
                              alt={option.alt}
                              className={"w-[30px] object-contain"}
                            />
                            <span className={"font-medium text-lg"}>{option.label}</span>
                          </div>
                          <div className={"text-lg"}>
                            {isSelected ? (
                              <RadioOnIcon className={"text-blue-500"} />
                            ) : (
                              <RadioOffIcon />
                            )}
                          </div>
                        </div>
                      );
                    })}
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
