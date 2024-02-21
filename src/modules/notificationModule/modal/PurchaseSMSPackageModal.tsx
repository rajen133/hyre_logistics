import React, { useContext, useEffect } from "react";

import * as yup from "yup";
import { Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";

import { BoxModal, MyButton, MySelectField } from "components";
import { AppContext, OptionContext } from "context";
import { commaSeparator, decodeSMSPackageOptionsHandler } from "utils";

import { SMSDataContext } from "../context";

function PurchaseSmsPackageModal() {
  const { purchasePackageHandler } = useContext(SMSDataContext);
  const {
    options: { smsPackageOptions },
    handlers: { getSMSPackageOptionsHandler },
  } = useContext(OptionContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    getSMSPackageOptionsHandler();
  }, []);
  const closeHandler = () => {
    navigate(-1);
  };
  const onSubmitHandler = (values) => {
    const packageDetails = smsPackageOptions?.find(
      (e) => e?.package_code == values?.package_type
    );
    let payload = {
      tenant_id: profileDetails?.tenant_id,
      package_type: values?.package_type,
      package_quantity: packageDetails?.sms_count,
      price: packageDetails?.price,
      package: "sms",
    };
    purchasePackageHandler(payload, {
      onSuccess: closeHandler,
    });
  };
  return (
    <BoxModal title={"Purchase SMS"} closeHandler={closeHandler}>
      <Formik
        validationSchema={yup.object().shape({
          package_type: yup.string().required("Please, select package"),
        })}
        initialValues={{ package: "sms", package_type: "" }}
        onSubmit={onSubmitHandler}
      >
        {({ values }) => {
          const packageDetails = smsPackageOptions?.find(
            (e) => e?.package_code == values?.package_type
          );
          return (
            <Form className={"flex flex-col gap-2"}>
              <MySelectField
                option={{
                  selectOptions:
                    decodeSMSPackageOptionsHandler(smsPackageOptions),
                }}
                name={"package_type"}
                label={"Package"}
              />
              {packageDetails && (
                <div
                  className={"flex flex-col gap-2 rounded-md  p-5 bg-gray-50"}
                >
                  <b className={"text-[22px]"}>
                    {packageDetails?.package_name} ({" "}
                    {commaSeparator(packageDetails?.sms_count)} SMS )
                  </b>

                  <div className={" text-[20px]"}>
                    Rs. {commaSeparator(packageDetails?.price)}
                  </div>
                  {values?.package_type && (
                    <MyButton type={"submit"} name={"Buy Now"} />
                  )}
                </div>
              )}
            </Form>
          );
        }}
      </Formik>
    </BoxModal>
  );
}

export default PurchaseSmsPackageModal;
