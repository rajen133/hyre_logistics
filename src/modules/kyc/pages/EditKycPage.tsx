import React, { useContext, useEffect, useRef, useState } from "react";
import { MyFile, MyInput, PageTemplate, MyButton, ViewFile } from "components";
import { PageLinks } from "constant";
import { Form, Formik, useField, useFormikContext } from "formik";
import { KYCFormik } from "../helpers";
import { getGenderOptions, getKycDocumentTypeOptions, getPhoneWithCountryCode } from "utils";
import { useAuthorization, useApiManager, useQueryParams } from "hooks";
import { AppIconType, CountryType, KycStatusEnum } from "interfaces";
import { getIconsHandler } from "utils";
import {
  PhoneIcon,
  PersonalDetailsIcon,
  ReviewIcon,
  PhoneVerificationIcon,
  ClockIcon,
  KycTickIcon,
  FrontImageIcon,
  BackImageIcon,
} from "components/icons";
import { useNavigate } from "react-router-dom";
import { useAppContext, KycContext } from "context";
import moment from "moment";
import { useLocation } from "react-router-dom";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";
import FormikValidationAnalytics from "../../../components/analytics/FormikValidationAnalytics";
import type { SVGProps } from "react";

type KycFlowStep = "phone" | "otp" | "form";

type KycUploadTileProps = {
  name: "frontImage" | "backImage";
  label?: string;
  Icon: React.ComponentType<SVGProps<SVGSVGElement>>;
};

function KycUploadTile({ name, label, Icon }: KycUploadTileProps) {
  const [field, meta, helpers] = useField<string>(name);
  const { uploadFileHandler, deleteFileHandler } = useApiManager();
  const {
    handler: { withLoading, setError },
  } = useAppContext();
  const DeleteIcon = getIconsHandler(AppIconType.DELETE);
  const inputRef = useRef<HTMLInputElement>(null);
  const value = field?.value;
  const isError = Boolean(meta?.error && meta?.touched);

  const openPicker = () => {
    inputRef.current?.click();
  };

  const changeHandler = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = e?.target?.files?.[0];
      if (!file) return;

      const fileName = file?.name?.toLowerCase?.() || "";
      const fileType = file?.type?.toLowerCase?.() || "";
      const isSvg = fileType === "image/svg+xml" || fileName.endsWith(".svg");
      if (isSvg) {
        setError("SVG files are not supported.");
        e.target.value = "";
        return;
      }

      await withLoading(async () => {
        const uploadedName = await uploadFileHandler(file);
        helpers.setValue(uploadedName);
        helpers.setTouched(true);
      });
    } catch (error: any) {
      setError(error?.message || "Something went wrong");
    } finally {
      e.target.value = "";
    }
  };

  const onDeleteHandler = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    await deleteFileHandler(value);
    helpers.setValue("");
    helpers.setTouched(true);
  };

  return (
    <div className="flex w-full flex-1 min-w-0 flex-col gap-2">
      <span className="text-sm font-medium text-gray-700">{label}</span>

      <div
        role="button"
        tabIndex={0}
        onClick={openPicker}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPicker();
          }
        }}
        className={`relative w-full overflow-hidden rounded-xl transition ${
          isError ? "ring-2 ring-red-500" : "hover:opacity-95"
        }`}
      >
        <input
          ref={inputRef}
          hidden
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/webp,image/gif,image/bmp,image/avif"
          name={field?.name}
          onChange={changeHandler}
        />

        {value ? (
          <div className="relative">
            <ViewFile
              className="h-[200px] w-full rounded-xl object-cover"
              name={[value]}
              onError={() => helpers.setValue("")}
            />
            <button
              type="button"
              onClick={onDeleteHandler}
              className="absolute right-3 top-3 rounded-md bg-red-600 p-2 text-white shadow-md"
            >
              <DeleteIcon />
            </button>
          </div>
        ) : (
          <Icon className="block h-auto w-full" />
        )}
      </div>

      {isError && <span className="text-xs text-red-500">{meta.error}</span>}
    </div>
  );
}

function OtpVerificationCard({ phoneCountry }: { phoneCountry: CountryType }) {
  const { values } = useFormikContext<{ phone?: string }>();
  const phone = values?.phone?.trim() || "";
  const displayPhone = phone
    ? phone.startsWith("+")
      ? phone
      : getPhoneWithCountryCode(phone, phoneCountry)
    : getPhoneWithCountryCode("", phoneCountry);

  return (
    <div className="flex w-full max-w-[520px] flex-col gap-6 overflow-hidden rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] p-4 text-left">
      <div className="flex flex-col gap-1">
        <span className="block text-sm font-semibold text-[#6B7280]">Enter Verification Code</span>

        <span className="block whitespace-nowrap text-sm leading-5 text-[#6B7280]">
          We&apos;ve sent 6- digit OTP to {displayPhone}
        </span>
      </div>

      <div className="flex flex-col gap-4">
        <div className="w-full [&_.ant-input-otp]:!flex [&_.ant-input-otp]:w-full [&_.ant-input-otp]:justify-between [&_.ant-input-otp]:gap-3 [&_.ant-input-otp]:flex-nowrap [&_.ant-input-otp-input-wrapper]:!flex-1 [&_.ant-input-otp-input-wrapper]:min-w-0 [&_.ant-input-otp-input]:!w-full [&_.ant-input-otp-input]:aspect-square [&_.ant-input-otp-input]:h-auto [&_.ant-input-otp-input]:max-h-[56px] [&_.ant-input-otp-input]:rounded-md">
          <MyInput
            autoFocus
            inputType="otp"
            otpLength={6}
            isRequired
            name="otp"
            inputSize="small"
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] leading-4">
        <span className="flex items-center gap-[5px] text-[#6B7280]">
          <ClockIcon />
          <span className="whitespace-nowrap">Code expires in</span>
          <span className="whitespace-nowrap font-semibold text-[#004AC6]">02:45</span>
        </span>

        <button type="button" className="flex items-center gap-[5px] font-semibold text-[#004AC6]">
          <span>Didn&apos;t receive code?</span>
          <span>Resend OTP</span>
        </button>
      </div>
    </div>
  );
}

function VerifiedPhoneNumberCard({
  phoneCountry,
  canChange,
  onChange,
}: {
  phoneCountry: CountryType;
  canChange: boolean;
  onChange: () => void;
}) {
  const { values } = useFormikContext<{ phone?: string }>();
  const phone = values?.phone?.trim() || "";
  const displayPhone = phone
    ? phone.startsWith("+")
      ? phone
      : getPhoneWithCountryCode(phone, phoneCountry)
    : "N/A";

  return (
    <div className="flex w-full items-center justify-between min-h-[77px] rounded-[8px] bg-[#DCE9FF80] p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
          <KycTickIcon />
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-gray-700">Verified Phone Number</span>
          <span className="text-base text-black">{displayPhone}</span>
        </div>
      </div>

      {canChange ? (
        <button
          type="button"
          onClick={onChange}
          className="text-sm font-medium text-[#004AC6] hover:underline"
        >
          Change
        </button>
      ) : (
        <span className="text-sm font-medium text-[#004AC6]">Verified</span>
      )}
    </div>
  );
}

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
  const { kycStatus, isUser, isAdmin, userDetails } = useAuthorization();
  const { trackFormSubmitted, trackKycStarted, trackKycSubmitted } = useHyreAnalytics();
  const isSubmitted = kycStatus !== KycStatusEnum.NOT_SUBMITTED;
  const canEdit = ![KycStatusEnum.VERIFIED, KycStatusEnum.REJECTED].includes(kycStatus);
  const didTrackKycStartRef = useRef(false);
  const getMyKycHandlerRef = useRef(kycContext.getMyKycHandler);
  const getDetailsHandlerRef = useRef(kycContext.getDetailsHandler);

  getMyKycHandlerRef.current = kycContext.getMyKycHandler;
  getDetailsHandlerRef.current = kycContext.getDetailsHandler;
  const phoneCountry =
    ((userDetails as { country?: CountryType } | undefined)?.country as CountryType | undefined) ??
    CountryType.NEPAL;
  const [showEdit, setShowEdit] = useState(() => {
    if (fromAdminKycDetails) return false;

    return !isSubmitted || canEdit;
  });
  const [kycFlowStep, setKycFlowStep] = useState<KycFlowStep>("phone");
  const showOtpVerification = kycFlowStep === "otp";
  const showKycForm = kycFlowStep === "form";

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
    return (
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
      </div>
    );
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
        <Form className="mt-2 rounded-[24px] bg-white px-6 py-6">
          <FormikValidationAnalytics formName="kyc_submit" />

          {/* Stepper */}
          <div className="m-auto mb-4 flex w-full max-w-[875px] min-h-[113px] sm:flex-row sm:items-center sm:justify-between p-4 ">
            <div className="flex flex-col items-center gap-[5px]">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-[0px_4px_6px_-4px_#2563EB4D,0px_10px_15px_-3px_#2563EB4D]">
                <PhoneIcon />
              </div>

              <span className="text-sm font-semibold text-[#2563EB] ">Phone</span>
            </div>

            <div className="h-[2px] w-28 bg-[#E2E8F0]" />

            <div className="flex flex-col items-center gap-[5px]">
              <PersonalDetailsIcon />
              <span className="text-sm font-medium text-[#94A3B8]">Personal Details</span>
            </div>

            <div className="h-[2px] w-28 bg-[#E2E8F0]" />

            <div className="flex flex-col items-center gap-[5px]">
              <ReviewIcon />
              <span className="text-sm font-medium text-[#94A3B8]">Review</span>
            </div>
          </div>

          {/* Main Content */}
          {showKycForm ? (
            <div className="mx-auto w-full max-w-[875px]">
              <div className="flex flex-col gap-6 mt-2 border rounded-xl bg-white p-5">
                <div className="flex flex-col items-center gap-4">
                  <MyFile label="Profile Image" name="displayPicture" className="w-full max-w-xs" />
                </div>

                <div className="flex flex-col gap-4">
                  <span className="font-semibold text-base border-b pb-1">
                    Personal Information
                  </span>
                  <MyInput
                    name="legalName"
                    label="Full Name"
                    placeholder="Enter your full name"
                    isRequired
                  />
                  {/* <MyInput
                    name="phone"
                    label="Phone Number"
                    placeholder="+977-98XXXXXXX"
                    isRequired
                    inputType="phone"
                    phoneCountry={phoneCountry}
                  /> */}
                  <VerifiedPhoneNumberCard
                    phoneCountry={phoneCountry}
                    canChange={canEdit}
                    onChange={() => setShowEdit(true)}
                  />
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
                  <div className="text-gray-400 text-xs -mt-3">
                    You must be at least 16 years old.
                  </div>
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
                  <div className="flex flex-col gap-5 sm:flex-row">
                    <KycUploadTile name="frontImage" Icon={FrontImageIcon} />
                    <KycUploadTile name="backImage" Icon={BackImageIcon} />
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

                {/* <MyFormSubmitButton /> */}
                <MyButton name="Save & Continue" htmlType="submit" />
              </div>
            </div>
          ) : (
            <div className="mx-auto grid w-full max-w-[875px] min-h-[580px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0px_12px_32px_0px_#191C1E0A] md:grid-cols-2 md:gap-0">
              {/* Left Info */}
              <div className="h-full w-full">
                <PhoneVerificationIcon className="block h-full w-full" />
              </div>

              {/* Right Form */}
              <div className="flex flex-col items-center justify-start text-center w-full h-full p-6 gap-5 border-l border-gray-200 rounded-tr-2xl rounded-br-2xl">
                <div className="flex flex-col items-center gap-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] shadow-[0px_4px_6px_-4px_#2563EB4D,0px_10px_15px_-3px_#2563EB4D]">
                    <PhoneIcon />
                  </div>

                  <span className="text-2xl font-bold text-black">Phone Number Verification</span>

                  <span className="max-w-sm text-sm leading-5 text-gray-500">
                    We'll send a one-time password (OTP) to verify your phone number and continue.
                  </span>
                </div>

                <div className="flex w-full flex-col items-center gap-6">
                  <div className="w-full max-w-sm">
                    <MyInput
                      name="phone"
                      placeholder="Enter phone number"
                      isRequired
                      inputType="phone"
                      phoneCountry={phoneCountry}
                    />
                  </div>
                  {showOtpVerification && <OtpVerificationCard phoneCountry={phoneCountry} />}

                  <div className="w-full max-w-sm">
                    {showOtpVerification ? (
                      <MyButton
                        name="Verify & Continue"
                        type="primary"
                        size="large"
                        className="w-full"
                        htmlType="button"
                        onClick={() => setKycFlowStep("form")}
                      />
                    ) : (
                      <MyButton
                        name="Send OTP"
                        type="primary"
                        size="large"
                        className="w-full"
                        htmlType="button"
                        onClick={() => setKycFlowStep("otp")}
                      />
                    )}
                    {/* <MyFormSubmitButton /> */}
                  </div>

                  <span className="text-xs font-medium text-gray-500">
                    Need help? Contact{" "}
                    <a
                      href="https://hyre.com.np/#contact"
                      target="_blank"
                      className="cursor-pointer underline"
                    >
                      support.
                    </a>
                  </span>
                </div>
              </div>
            </div>
          )}
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditKYC;
