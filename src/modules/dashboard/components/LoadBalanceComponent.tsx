import React, { useContext, useState } from "react";
import { MyButton, MyInput, MyModal } from "components";
import { AppIconType, LoadWalletServiceProvider } from "interfaces";
import { Form, Formik } from "formik";
import { WalletContext } from "context";
import * as yup from "yup";
import { getIconsHandler } from "utils";
import EsewaIcon from "assets/esewa.png";

function LoadBalanceComponent() {
  const [isOpen, setOpen] = useState(false);
  const { loadPaymentHandler } = useContext(WalletContext);
  const CheckIcon = getIconsHandler(AppIconType.RADIO_ON);

  const onSubmitHandler = async (values: any) => {
    await loadPaymentHandler(values, {
      onSuccess: async () => {
        setOpen(false);
      },
      onError: async () => {
        setOpen(false);
      },
    });
  };
  return (
    <>
      <MyButton
        onClick={() => setOpen(true)}
        iconType={AppIconType.ADD}
        name={"Load Wallet"}
        className={"rounded-full"}
      />
      {isOpen && (
        <MyModal title={""} onCancel={() => setOpen(false)}>
          <Formik
            initialValues={{
              amount: "",
              serviceProvider: LoadWalletServiceProvider.ESEWA,
            }}
            validationSchema={yup.object().shape({
              serviceProvider: yup.string().required(""),

              amount: yup
                .number()
                .typeError("Amount must be number")
                .transform((_value, originalValue) =>
                  originalValue === "" ? NaN : Number(originalValue),
                )
                .min(10, " Amount (NPR) must be greater or equal to 10")
                .when("serviceProvider", {
                  is: LoadWalletServiceProvider.KHALTI,
                  then: (Schema) =>
                    Schema.max(
                      25000,
                      "Amount (NPR) must be less or equal to 25000",
                    ),
                  otherwise: (schema) =>
                    schema.max(
                      100000,
                      "Amount (NPR) must be less or equal to 100000",
                    ),
                })

                .required(" "),
            })}
            onSubmit={onSubmitHandler}
          >
            <Form className={"flex flex-col gap-5"}>
              {/* Amount Section */}
              <span className={"text-xl font-bold"}>Load Wallet</span>
              <div>
                <h2 className="text-sm font-semibold text-gray-700 mb-2">
                  Amount (Rs.)
                </h2>
                <MyInput
                  name={"amount"}
                  inputType={"number"}
                  placeholder={"00.00"}
                />
              </div>

              {/* Payment Method Section */}
              <div>
                <h3 className="text-md font-medium text-gray-700 mb-2">
                  Load via
                </h3>
                <div className="flex items-center gap-4 p-3 border-blue-500 border  rounded-md">
                  <div>
                    <CheckIcon className={"text-lg text-blue-500"} />
                  </div>
                  <div className={"flex items-center gap-2"}>
                    <img
                      className={"w-10 rounded-full shadow-sm"}
                      alt={"esewa"}
                      src={EsewaIcon}
                    />
                    <div className="text-md font-medium text-black">
                      eSewa - Mobile Wallet
                    </div>
                  </div>
                </div>
              </div>
              <MyButton name={"Confirm"} htmlType={"submit"} />
            </Form>
          </Formik>
        </MyModal>
      )}
    </>
  );
}

export default LoadBalanceComponent;
