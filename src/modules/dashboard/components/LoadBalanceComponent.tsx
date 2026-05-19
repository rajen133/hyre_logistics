import React, { useContext, useState } from "react";
import { MyButton, MyInput, MyModal, FormikRadio } from "components";
import { AppIconType, LoadWalletServiceProvider } from "interfaces";
import { Form, Formik } from "formik";
import { useAppContext, WalletContext } from "context";
import { useHyreAnalytics } from "hooks";
import {} from "../components";
import * as yup from "yup";
import EsewaIcon from "assets/esewa.png";
import KhaltiIcon from "assets/khalti_icon.png";
import IpsLogo from "assets/connectips_logo.png";
import FormikValidationAnalytics from "../../../components/analytics/FormikValidationAnalytics";
function LoadBalanceComponent() {
  const [loading, setLoading] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const { loadPaymentHandler } = useContext(WalletContext);
  const {
    handler: { setError },
  } = useAppContext();
  const { trackCtaClicked, trackFormSubmitted, trackWalletLoadStarted } = useHyreAnalytics();
  // const CheckIcon = getIconsHandler(AppIconType.RADIO_OFF);

  const onSubmitHandler = async (values: any) => {
    trackFormSubmitted({ formName: "wallet_load" });
    trackWalletLoadStarted({
      paymentProvider: values?.serviceProvider,
      amount: values?.amount,
    });

    setLoading(true);
    await loadPaymentHandler(values, {
      onSuccess: async (res) => {
        if (values.serviceProvider === LoadWalletServiceProvider.KHALTI) {
          if (res?.success === false) {
            setLoading(false);
            setError(res?.message || "Unable to initiate payment.");
            return;
          }
          const url = res?.config?.payment_url;
          if (!url) {
            setLoading(false);
            setError("Payment URL not found.");
            return;
          }

          setLoading(false);
          setOpen(false);

          setTimeout(() => {
            window.location.href = url;
          }, 300);
        } else {
          //eSewa
          setLoading(false);
          setOpen(false);
        }
      },
      onError: async (error) => {
        setLoading(false);
        setError(error?.message || "Unable to initiate payment.");
      },
    });
  };
  return (
    <>
      <MyButton
        onClick={() => {
          trackCtaClicked({
            ctaName: "open_wallet_load_modal",
            ctaLocation: "wallet",
          });
          setOpen(true);
        }}
        iconType={AppIconType.ADD}
        name={"Load Wallet"}
        className={"rounded-full"}
      />
      {isOpen && (
        <MyModal title={""} onCancel={() => setOpen(false)}>
          <Formik
            initialValues={{
              amount: "",
              serviceProvider: LoadWalletServiceProvider.CONNECT_IPS,
            }}
            validationSchema={yup.object().shape({
              amount: yup
                .number()
                .typeError("Amount must be number")
                .transform((_value, originalValue) =>
                  originalValue === "" ? NaN : Number(originalValue)
                )
                .min(10, " Amount (NPR) must be greater or equal to 10")
                .max(100000, "Amount (NPR) must be less or equal to 100000")
                .required(" "),
              serviceProvider: yup.string().required(" "),
            })}
            onSubmit={onSubmitHandler}
          >
            <Form className="flex flex-col gap-5">
              <FormikValidationAnalytics formName="wallet_load" />
              <span className="text-xl font-bold">Load Wallet</span>

              <div>
                <h2 className="text-sm font-semibold text-gray-700 mb-2">Amount (Rs.)</h2>
                <MyInput name="amount" inputType="number" placeholder="00.00" />
              </div>

              <div>
                <h3 className="text-md font-medium text-gray-700 mb-2">Load via</h3>

                <div className="flex flex-col gap-3 p-3 border-blue-500 border rounded-md">
                  <FormikRadio
                    value={LoadWalletServiceProvider.CONNECT_IPS}
                    icon={IpsLogo}
                    iconClassName="scale-125"
                    label="ConnectIPS"
                  />

                  <FormikRadio
                    value={LoadWalletServiceProvider.ESEWA}
                    icon={EsewaIcon}
                    label="eSewa - Mobile Wallet"
                  />

                  <FormikRadio
                    value={LoadWalletServiceProvider.KHALTI}
                    icon={KhaltiIcon}
                    label="Khalti - Digital Wallet"
                  />
                </div>
              </div>

              <MyButton
                name={loading ? "Processing..." : "Confirm"}
                htmlType="submit"
                disabled={loading}
              />
            </Form>
          </Formik>
        </MyModal>
      )}
    </>
  );
}

export default LoadBalanceComponent;
