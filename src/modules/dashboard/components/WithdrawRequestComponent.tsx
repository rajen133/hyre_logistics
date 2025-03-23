import React, { useContext, useEffect, useState } from "react";
import { MyButton, MyFormSubmitButton, MyInput, MyModal } from "components";
import { AppIconType, WithdrawMethodEnum } from "interfaces";
import { Form, Formik } from "formik";
import { WalletContext, WithdrawContext } from "context";
import * as yup from "yup";

function WithdrawRequestComponent() {
  const [isOpen, setOpen] = useState(false);
  const { getWithdrawAccountHandler, isWithdrawAccountLoading, editHandler } =
    useContext(WithdrawContext);
  const { getMyWalletHandler, myWallet } = useContext(WalletContext);

  useEffect(() => {
    (async () => {
      await getWithdrawAccountHandler();
    })();
  }, []);
  const onSubmitHandler = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        await getMyWalletHandler();
      },
    });
  };
  return (
    <>
      <MyButton
        variant={"outlined"}
        onClick={() => setOpen(true)}
        iconType={AppIconType.RECEIPT}
        name={"Withdraw Request"}
      />
      {isOpen && (
        <MyModal title={"Withdraw Request"} onCancel={() => setOpen(false)}>
          <Formik
            initialValues={WithdrawFormik.initialValues()}
            validationSchema={WithdrawFormik.validationSchema(
              myWallet?.availableBalance,
            )}
            onSubmit={onSubmitHandler}
          >
            {({ values }) => {
              return (
                <Form className={"flex flex-col gap-2"}>
                  <div className={"bg-bgSecondary p-2 rounded-md"}>
                    <span>
                      Available balance: Rs. {myWallet?.availableBalance}
                    </span>
                  </div>
                  <MyInput
                    name={"requestedAmount"}
                    placeholder={"Eg: 100"}
                    inputType={"number"}
                    isRequired
                    label={"Request amount"}
                  />
                  <MyInput
                    placeholder={"Enter remarks"}
                    name={"customerReason"}
                    inputType={"text-area"}
                    label={"Remarks"}
                  />
                  <div className={"flex flex-col gap-2 mt-2"}>
                    <span className={"font-bold"}>
                      Withdraw account details
                    </span>
                    <div className={"flex flex-col gap-2"}>
                      <MyInput
                        isRequired
                        options={[
                          {
                            label: "Esewa",
                            value: WithdrawMethodEnum.ESEWA,
                          },
                          {
                            label: "Khalti",
                            value: WithdrawMethodEnum.KHALTI,
                          },
                          {
                            label: "Bank",
                            value: WithdrawMethodEnum.BANK,
                          },
                        ]}
                        name={"withdrawnTo.method"}
                        inputType={"select"}
                        label={"Method"}
                        placeholder={"Select method"}
                      />
                      {(values?.withdrawnTo.method ===
                        WithdrawMethodEnum.ESEWA ||
                        values?.withdrawnTo.method ===
                          WithdrawMethodEnum.KHALTI) && (
                        <MyInput
                          name={"withdrawnTo.mobileNumber"}
                          isRequired
                          placeholder={"Enter phone number"}
                          label={"Phone number"}
                        />
                      )}
                      {values?.withdrawnTo.method ===
                        WithdrawMethodEnum.BANK && (
                        <>
                          <MyInput
                            label={"Bank name"}
                            isRequired
                            placeholder={"Enter bank name"}
                            name={"withdrawnTo.bankName"}
                          />
                          <div className={"grid grid-cols-2 gap-3"}>
                            <MyInput
                              isRequired
                              placeholder={"Enter account name"}
                              name={"withdrawnTo.bankAccountName"}
                              label={"A/C name"}
                            />
                            <MyInput
                              isRequired
                              placeholder={"Enter account number"}
                              name={"withdrawnTo.bankAccountNumber"}
                              label={"A/C number"}
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <MyButton name={"Request"} htmlType={"submit"} />
                </Form>
              );
            }}
          </Formik>
        </MyModal>
      )}
    </>
  );
}

const WithdrawFormik = {
  initialValues: () => {
    return {
      requestedAmount: 0,
      customerReason: "",
    };
  },
  validationSchema: (maxRequestAmount: number) =>
    yup.object().shape({
      requestedAmount: yup
        .number()
        .min(10, "Withdraw amount must be greater than Rs. 10")
        .max(maxRequestAmount, "Insufficient balance")
        .required(" "),
    }),
};
export default WithdrawRequestComponent;
