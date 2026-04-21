import React, { useContext, useEffect, useRef, useState } from "react";
import { MyFile, MyFormSubmitButton, MyInput, PageTemplate } from "components";
import { PageLinks } from "constant";
import { Form, Formik } from "formik";
import { KYCFormik } from "../helpers";
import { getGenderOptions, getKycDocumentTypeOptions } from "utils";
import { useAuthorization, useQueryParams } from "hooks";
import { KycStatusEnum } from "interfaces";
import { useNavigate } from "react-router-dom";
import { useAppContext, KycContext } from "context";
import moment from "moment";
import { useLocation } from "react-router-dom";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";
import FormikValidationAnalytics from "../../../components/analytics/FormikValidationAnalytics";

function EditKYC() {
  const location = useLocation();
  const fromAdminKycDetails =
    ((location.state ?? {}) as { fromAdminDetails?: boolean }).fromAdminDetails === true;
  const kycContext = useContext(KycContext);
  const { editId, goToKYCDetails, getKycPageLink } = useQueryParams();
  const {
    handler: { getCurrentHandler },
  } = useAppContext();
  const navigate = useNavigate();
  const { kycStatus, isUser, isAdmin } = useAuthorization();
  const { trackFormSubmitted, trackKycStarted, trackKycSubmitted } = useHyreAnalytics();
  const isSubmitted = kycStatus !== KycStatusEnum.NOT_SUBMITTED;
  const canEdit = ![KycStatusEnum.VERIFIED, KycStatusEnum.REJECTED].includes(kycStatus);
  const didTrackKycStartRef = useRef(false);
  const getMyKycHandlerRef = useRef(kycContext.getMyKycHandler);
  const getDetailsHandlerRef = useRef(kycContext.getDetailsHandler);

  getMyKycHandlerRef.current = kycContext.getMyKycHandler;
  getDetailsHandlerRef.current = kycContext.getDetailsHandler;
  const [showEdit, setShowEdit] = useState(() => {
    if (fromAdminKycDetails) return false;

    return !isSubmitted || canEdit;
  });

  useEffect(() => {
    void (async () => {
      if (isUser) {
        if (!isSubmitted) return;
        await getMyKycHandlerRef.current();
      }
      if (isAdmin) {
        await getDetailsHandlerRef.current(editId);
      }
    })();
  }, [editId, isAdmin, isSubmitted, isUser]);

  useEffect(() => {
    if (!isUser || didTrackKycStartRef.current) return;
    didTrackKycStartRef.current = true;
    trackKycStarted();
  }, [isUser, trackKycStarted]);

  const onSubmit = async (values: Record<string, unknown>) => {
    const payload = editId ? { ...values, _id: editId } : values;

    trackFormSubmitted({ formName: "kyc_submit" });
    await kycContext.editHandler(payload, {
      onSuccess: async () => {
        if (isUser) {
          trackKycSubmitted();
        }
        await getCurrentHandler();
        isUser ? navigate(PageLinks.kyc.my) : goToKYCDetails(editId);
      },
    });
  };

  if (isAdmin && isSubmitted && !showEdit) {
    <div className="flex flex-col gap-4 border rounded-xl p-4 bg-white">
      <div className="text-gray-800 font-semibold text-lg">KYC Preview</div>
      <div className="text-sm text-gray-600">Name: {kycContext.myKyc?.legalName || "-"}</div>
      <div className="text-sm text-gray-600">Phone: {kycContext.myKyc?.phone || "-"}</div>
      <div className="text-sm text-gray-600">Gender: {kycContext.myKyc?.gender || "-"}</div>
      <div className="text-sm text-gray-600">
        Document Type: {kycContext.myKyc?.documentType || "-"}
      </div>
      <div className="text-sm text-gray-600">
        Date of Birth:{" "}
        {kycContext.myKyc?.dateOfBirth
          ? moment(kycContext.myKyc?.dateOfBirth).format("YYYY-MM-DD")
          : "-"}
      </div>
      {canEdit && (
        <div className="mt-2">
          <button
            onClick={() => setShowEdit(true)}
            className="text-sm px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Edit My KYC
          </button>
        </div>
      )}
    </div>;
  }

  return (
    <PageTemplate
      backLink={
        isUser
          ? !isSubmitted
            ? PageLinks?.dashboard?.list
            : PageLinks.kyc.my
          : getKycPageLink(editId)
      }
      title={"Submit KYC"}
    >
      <Formik
        enableReinitialize
        initialValues={KYCFormik.initialValue(isAdmin ? kycContext.details : kycContext.myKyc)}
        validationSchema={KYCFormik.validationSchema}
        onSubmit={onSubmit}
      >
        <Form className="flex flex-col gap-6 mt-2 border rounded-xl bg-white p-5">
          <FormikValidationAnalytics formName="kyc_submit" />
          <div className="flex flex-col items-center gap-4">
            <MyFile label="Profile Image" name="displayPicture" className="w-full max-w-xs" />
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-semibold text-base border-b pb-1">Personal Information</span>
            <MyInput
              name="legalName"
              label="Full Name"
              placeholder="Enter your full name"
              isRequired
            />
            <MyInput name="phone" label="Phone Number" placeholder="+977-98XXXXXXX" isRequired />
            <MyInput
              name="gender"
              radioOptions={getGenderOptions()}
              inputType="radio"
              label="Gender"
              isRequired
            />
            <MyInput
              name="dateOfBirth"
              inputType="date"
              label="Date of Birth"
              maxDate={moment().subtract(16, "year").toISOString()}
              isRequired
            />
            <div className="text-gray-400 text-xs -mt-3">You must be at least 16 years old.</div>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-semibold text-base border-b pb-1">Document Details</span>
            <MyInput
              name="documentType"
              options={getKycDocumentTypeOptions()}
              inputType="select"
              label="Document Type"
              isRequired
            />
            <div className="grid grid-cols-2 gap-5">
              <MyFile name="frontImage" label="Front Image" isRequired />
              <MyFile name="backImage" label="Back Image" isRequired />
            </div>
            {isAdmin && (
              <div className={"grid grid-cols-2 gap-5"}>
                <MyInput
                  name={"documentNumber"}
                  label={"Document Number"}
                  placeholder={"Enter document number"}
                />
                <MyInput
                  name={"issuedPlace"}
                  label={"Issued place"}
                  placeholder={"Enter issues place"}
                />
                <MyInput name={"issuedDate"} label={"Issued Date"} inputType={"date"} />{" "}
                <MyInput name={"expiryDate"} label={"Expiry Date"} inputType={"date"} />
              </div>
            )}
          </div>

          <MyFormSubmitButton />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditKYC;
