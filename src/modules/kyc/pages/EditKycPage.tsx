import React, { useContext, useEffect } from "react";
import { MyFile, MyFormSubmitButton, MyInput, PageTemplate } from "components";
import { PageLinks } from "constant";
import { Form, Formik } from "formik";
import { KYCFormik } from "../helpers";
import { KycContext } from "../context";
import { getGenderOptions, getKycDocumentTypeOptions } from "utils";
import { useAuthorization } from "hooks";
import { GenderEnum, KycStatusEnum } from "interfaces";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "context";
import moment from "moment";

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
    <PageTemplate
      backLink={!isSubmitted ? PageLinks?.dashboard?.list : PageLinks.kyc.my}
      title={"Submit KYC"}
    >
      <Formik
        enableReinitialize
        initialValues={KYCFormik.initialValue(myKyc)}
        validationSchema={KYCFormik.validationSchema}
        onSubmit={onSubmit}
      >
        <Form className={"flex flex-col gap-5"}>
          <div
            className={
              "grid sm:grid-cols-2 grid-cols-1  items-center sm:justify-start justify-center gap-5"
            }
          >
            <div className={"flex flex-col gap-5 sm:order-first order-last"}>
              <MyInput
                name={"legalName"}
                label={"Name"}
                placeholder={"Enter your full name"}
                isRequired
              />
              <MyInput
                name={"gender"}
                radioOptions={[
                  {
                    label: "Male",
                    value: GenderEnum.MALE,
                  },
                  {
                    label: "Female",
                    value: GenderEnum.FEMALE,
                  },
                  {
                    label: "Prefer not to say",
                    value: GenderEnum.OTHER,
                  },
                ]}
                inputType={"radio"}
                label={"Gender"}
                placeholder={"Select gender"}
                isRequired
              />
            </div>

            <MyFile label={"Profile Image"} name={"displayPicture"} />
          </div>

          <div className={"flex flex-col gap-4"}>
            <span className={"font-bold"}>Document Details</span>
            <div className={"grid sm:grid-cols-2 grid-cols-1 gap-5"}>
              <MyInput
                name={"documentType"}
                options={getKycDocumentTypeOptions()}
                inputType={"select"}
                label={"Type"}
                isRequired
              />
              <div>
                <MyInput
                  name={"dateOfBirth"}
                  inputType={"date"}
                  label={"Date of birth"}
                  maxDate={moment().subtract(16, "year").toISOString()}
                />
                <div className={"text-gray-400 text-xs mt-1"}>
                  The minimum age requirement is 16 years.
                </div>
              </div>
              <div className={"grid grid-cols-2 col-span-2 gap-5"}>
                <MyFile name={"frontImage"} label={"Front Image"} isRequired />
                <MyFile name={"backImage"} label={"Back Image"} isRequired />
              </div>
              {/*<MyInput*/}
              {/*  name={"documentNumber"}*/}
              {/*  inputType={"text"}*/}
              {/*  label={"Document number"}*/}
              {/*  placeholder={"Enter document number"}*/}
              {/*  isRequired*/}
              {/*/>*/}
              {/*<MyInput*/}
              {/*  name={"issuedPlace"}*/}
              {/*  inputType={"text"}*/}
              {/*  label={"Issued place"}*/}
              {/*  placeholder={"Enter issued place"}*/}
              {/*  isRequired*/}
              {/*/>{" "}*/}
              {/*<MyInput*/}
              {/*  maxDate={moment().toISOString()}*/}
              {/*  name={"issuedDate"}*/}
              {/*  inputType={"date"}*/}
              {/*  label={"Issued date"}*/}
              {/*  isRequired*/}
              {/*/>{" "}*/}
              {/*<MyInput*/}
              {/*  minDate={moment().subtract(1, "day").toISOString()}*/}
              {/*  name={"expiryDate"}*/}
              {/*  inputType={"date"}*/}
              {/*  label={"Expiry date"}*/}
              {/*  isRequired*/}
              {/*/>*/}
            </div>
          </div>
          <MyFormSubmitButton />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditKYC;
