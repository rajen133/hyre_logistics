import React, { useContext, useState } from "react";
import { MyButton, MyFormSubmitButton, MyInput, MyModal } from "components";
import { AppIconType, LoadWalletServiceProvider } from "interfaces";
import { Form, Formik } from "formik";
import { WalletContext } from "context";
import * as yup from "yup";
function LoadBalanceComponent() {
  const [isOpen, setOpen] = useState(false);
  const { loadPaymentHandler } = useContext(WalletContext);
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
        name={"Load Balance"}
      />
      {isOpen && (
        <MyModal title={"Load Balance"} onCancel={() => setOpen(false)}>
          <Formik
            initialValues={{
              amount: 0,
              serviceProvider: LoadWalletServiceProvider.ESEWA,
            }}
            validationSchema={yup.object().shape({
              amount: yup.number().min(0, " ").required(" "),
              serviceProvider: yup.string().required(" "),
            })}
            onSubmit={onSubmitHandler}
          >
            <Form className={"flex flex-col gap-2"}>
              <MyInput
                name={"amount"}
                placeholder={"Eg: 100"}
                inputType={"number"}
                isRequired
                label={"Loaded amount"}
              />
              <MyInput
                label={"Payment Options"}
                name={"serviceProvider"}
                inputType={"radio"}
                radioOptions={[
                  {
                    label: "Esewa",
                    value: LoadWalletServiceProvider.ESEWA,
                  },
                ]}
              />
              <MyFormSubmitButton />
            </Form>
          </Formik>
        </MyModal>
      )}
    </>
  );
}

export default LoadBalanceComponent;
