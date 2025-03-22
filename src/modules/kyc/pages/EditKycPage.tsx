import React, { useContext, useEffect } from "react";
import { MyFile, MyFormSubmitButton, MyInput, PageTemplate } from "components";
import { PageLinks } from "constant";
import { Form, Formik } from "formik";
import { KYCFormik } from "../helpers";
import { KycContext } from "../context";
import { getGenderOptions, getKycDocumentTypeOptions } from "utils";
import { useAuthorization } from "hooks";
import { KycStatusEnum } from "interfaces";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "context";

function EditKYC() {
  const { getMyKycHandler, myKyc, isMyKycLoading, editHandler } =
    useContext(KycContext);
  const {
    handler: { getCurrentHandler },
  } = useAppContext();
  const navigate = useNavigate();
  const { kycStatus } = useAuthorization();
  const isSubmitted = kycStatus !== KycStatusEnum.NOT_SUBMITTED;
  useEffect(() => {
    (async () => {
      if (!isSubmitted) return;
      await getMyKycHandler();
    })();
  }, []);
  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        await getCurrentHandler();
        navigate(PageLinks.kyc.my);
      },
    });
  };
  return (
    <PageTemplate backLink={PageLinks.kyc.my} title={"Submit KYC"}>
      <Formik
        enableReinitialize
        initialValues={KYCFormik.initialValue(myKyc)}
        validationSchema={KYCFormik.validationSchema}
        onSubmit={onSubmit}
      >
        <Form className={"flex flex-col gap-5"}>
          <div className={"grid grid-cols-2 gap-5"}>
            <MyInput
              name={"legalName"}
              label={"Name"}
              placeholder={"Enter your full name"}
              isRequired
            />
            <MyFile name={"displayPicture"} />
          </div>
          <div className={"grid grid-cols-2 gap-5"}>
            <MyInput
              name={"gender"}
              options={getGenderOptions()}
              inputType={"select"}
              label={"Gender"}
              placeholder={"Select gender"}
              isRequired
            />
            <MyInput
              name={"dateOfBirth"}
              inputType={"date"}
              label={"Date of birth"}
              isRequired
            />{" "}
          </div>
          <div className={"flex flex-col gap-4"}>
            <span className={"font-bold"}>Document Details</span>
            <div className={"flex flex-col gap-5"}>
              <MyInput
                name={"documentType"}
                options={getKycDocumentTypeOptions()}
                inputType={"select"}
                label={"Document Type"}
                isRequired
              />{" "}
              <div className={"grid grid-cols-2 gap-5"}>
                <MyFile name={"frontImage"} label={"Front Image"} isRequired />
                <MyFile name={"backImage"} label={"Back Image"} isRequired />
              </div>
              <div className={"grid grid-cols-2 gap-5"}>
                <MyInput
                  name={"documentNumber"}
                  inputType={"text"}
                  label={"Document number"}
                  placeholder={"Enter document number"}
                  isRequired
                />
                <MyInput
                  name={"issuedPlace"}
                  inputType={"text"}
                  label={"Issued place"}
                  placeholder={"Enter issued place"}
                  isRequired
                />{" "}
                <MyInput
                  name={"issuedDate"}
                  inputType={"date"}
                  label={"Issued date"}
                  isRequired
                />{" "}
                <MyInput
                  name={"expiryDate"}
                  inputType={"date"}
                  label={"Expiry date"}
                  isRequired
                />
              </div>
            </div>
          </div>
          <MyFormSubmitButton />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditKYC;
