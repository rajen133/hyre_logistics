import React, { useContext, useEffect, useRef } from "react";
import { CloseCircleIcon, LoadingAnimation, MyButton, PageTemplate, ViewFile } from "components";
import { PageLinks } from "constant";
import { KycContext } from "context";
import { useAuthorization, useQueryParams, useScreenSize } from "hooks";
import { AppIconType, KycStatusEnum, type ICallbackFunction, type IKyc } from "interfaces";
import { useNavigate } from "react-router-dom";
import { getIconsHandler } from "utils";
import { getPhoneWithCountryCode } from "utils";
import { Alert } from "antd";
import { ClockCircleOutlined } from "@ant-design/icons";
import { Form, Formik } from "formik";
import {
  KYCFormik,
  KYC_MESSAGE,
  clearKycDobCalendar,
  inferKycDobCalendar,
  loadKycDobCalendar,
  type DobCalendar,
} from "../helpers";
import moment from "moment";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";
import { CountryType } from "interfaces";

const kycPhoneCountryKey = (uid: string) => `kycPhoneCountry:${uid}`;

function loadKycPhoneCountry(uid?: string | null): CountryType | null {
  if (!uid) return null;
  const raw = sessionStorage.getItem(kycPhoneCountryKey(uid));
  return raw && Object.values(CountryType).includes(raw as CountryType)
    ? (raw as CountryType)
    : null;
}

type KycReviewSummaryProps = {
  kyc?: Partial<IKyc>;
  onEditDetails: () => void;
  showActions?: boolean;
  showStatusBadge?: boolean;
  phoneCountry?: CountryType;
  submitLabel?: string;
  dateOfBirthCalendar?: DobCalendar;
};

function MyKycPage() {
  const kycContext = useContext(KycContext);
  const { myKyc, isMyKycLoading } = kycContext;
  const { kycStatus, userDetails, currentUserId } = useAuthorization();
  const { trackKycStatusChanged } = useHyreAnalytics();
  const navigate = useNavigate();
  const isSubmitted = kycStatus !== KycStatusEnum.NOT_SUBMITTED;
  const lastTrackedStatusRef = useRef<KycStatusEnum | null>(null);
  const getMyKycHandlerRef = useRef<(query?: unknown) => Promise<void>>(() => Promise.resolve());
  const editHandlerRef = useRef<(payload: unknown, cb?: ICallbackFunction) => Promise<void>>(() =>
    Promise.resolve()
  );

  getMyKycHandlerRef.current = (query?: unknown) => kycContext.getMyKycHandler(query);
  editHandlerRef.current = (payload: unknown, cb?: ICallbackFunction) =>
    kycContext.editHandler(payload, cb);

  useEffect(() => {
    void (async () => {
      if (isSubmitted) {
        await getMyKycHandlerRef.current();
      } else {
        navigate(PageLinks.kyc.edit);
      }
    })();
  }, [isSubmitted, navigate]);

  useEffect(() => {
    if (!myKyc?.status || lastTrackedStatusRef.current === myKyc.status) return;
    lastTrackedStatusRef.current = myKyc.status;
    trackKycStatusChanged({ kycStatus: myKyc.status });
  }, [myKyc?.status, trackKycStatusChanged]);

  const { getResponsiveBackLink } = useQueryParams();
  const message = KYC_MESSAGE?.[myKyc?.status];
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const { isSmScreen } = useScreenSize();
  const alertIcon =
    myKyc?.status === KycStatusEnum.PENDING ? (
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FAAD14] !text-white">
        <ClockCircleOutlined />
      </span>
    ) : myKyc?.status === KycStatusEnum.REJECTED ? (
      <span className="flex h-6 w-6 items-center justify-center rounded-full">
        <CloseCircleIcon />
      </span>
    ) : undefined;
  const showEditIcon =
    myKyc?.status !== KycStatusEnum.VERIFIED && myKyc?.status !== KycStatusEnum.REJECTED;
  const adminRemarkItems = getRemarkItems(myKyc?.adminRemarks);
  const phoneCountry =
    loadKycPhoneCountry(currentUserId) ??
    (userDetails as { country?: CountryType } | undefined)?.country ??
    CountryType.NEPAL;
  const storedDobCalendar = currentUserId ? loadKycDobCalendar(currentUserId) : null;

  useEffect(() => {
    if (isMyKycLoading || !currentUserId || !storedDobCalendar) return;
    clearKycDobCalendar(currentUserId);
  }, [currentUserId, isMyKycLoading, storedDobCalendar]);

  const onEditDetails = () => {
    navigate(PageLinks.kyc.edit, { state: { openKycForm: true } });
  };

  const handleFinalSubmit = async (values: Record<string, unknown>) => {
    if (!myKyc?._id) return;
    const payloadValues = { ...(values as Record<string, unknown>) };
    delete payloadValues.otp;
    const dobCalendar =
      storedDobCalendar ??
      inferKycDobCalendar({
        dateOfBirth:
          typeof payloadValues.dateOfBirth === "string" ? payloadValues.dateOfBirth : null,
        dateOfBirthBS:
          typeof payloadValues.dateOfBirthBS === "string" ? payloadValues.dateOfBirthBS : null,
      });
    const normalizedPayload =
      dobCalendar === "BS"
        ? {
            ...payloadValues,
            dateOfBirth: null,
            dateOfBirthBS: (payloadValues.dateOfBirthBS as string) || null,
          }
        : {
            ...payloadValues,
            dateOfBirthBS: null,
          };

    await editHandlerRef.current(
      {
        ...normalizedPayload,
        _id: myKyc._id,
      },
      {
        onSuccess: async () => {
          await getMyKycHandlerRef.current();
        },
      }
    );
  };

  return (
    <PageTemplate backLink={isSmScreen ? undefined : getResponsiveBackLink()} title="My KYC">
      {isMyKycLoading ? (
        <div className="flex items-center justify-center h-full">
          <LoadingAnimation />
        </div>
      ) : (
        <div className="mx-auto flex w-full max-w-[875px] min-h-[113px] flex-col items-stretch justify-start gap-5">
          <Alert
            showIcon
            icon={alertIcon}
            className="w-full [&_.ant-alert-message]:!mb-0 [&_.ant-alert-description]:!mt-1"
            type={
              myKyc?.status === "VERIFIED"
                ? "success"
                : myKyc?.status === "FAILED"
                  ? "error"
                  : "warning"
            }
            description={
              <div className="flex flex-col gap-1 text-sm text-[#6B7280]">
                <div>{message?.description}</div>
                {myKyc?.status === KycStatusEnum.REJECTED && adminRemarkItems.length > 0 && (
                  <div className="pt-1">
                    <div className="text-red-500">Admin remarks:</div>
                    <ul className="list-disc pl-6 text-sm text-[#6B7280]">
                      {adminRemarkItems.map((remark, index) => (
                        <li key={`${remark}-${index}`}>{remark}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            }
            message={
              <div className="flex items-center justify-between">
                <span className="text-black">{message?.title}</span>
                {showEditIcon && (
                  <div className="cursor-pointer hover:text-blue-600" onClick={onEditDetails}>
                    <EditIcon />
                  </div>
                )}
              </div>
            }
          />

          {myKyc?.status !== KycStatusEnum.VERIFIED ? (
            <Formik
              enableReinitialize
              initialValues={KYCFormik.initialValue(myKyc)}
              onSubmit={handleFinalSubmit}
            >
              <Form className="flex w-full flex-col gap-3">
                <KycReviewSummary
                  kyc={myKyc as Partial<IKyc>}
                  phoneCountry={phoneCountry}
                  onEditDetails={onEditDetails}
                  showActions={false}
                  showStatusBadge
                  dateOfBirthCalendar={storedDobCalendar ?? undefined}
                />
              </Form>
            </Formik>
          ) : (
            <KycReviewSummary
              kyc={myKyc as Partial<IKyc>}
              phoneCountry={phoneCountry}
              onEditDetails={onEditDetails}
              showActions={false}
              showStatusBadge
              dateOfBirthCalendar={storedDobCalendar ?? undefined}
            />
          )}
        </div>
      )}
    </PageTemplate>
  );
}

export function KycReviewSummary({
  kyc,
  onEditDetails,
  showActions = true,
  showStatusBadge = false,
  phoneCountry,
  submitLabel = "Submit",
  dateOfBirthCalendar,
}: KycReviewSummaryProps) {
  const initials = getInitials(kyc?.legalName);
  const phone = kyc?.phone?.trim() || "";
  const displayPhone =
    phone && phoneCountry ? getPhoneWithCountryCode(phone, phoneCountry) : phone || "N/A";
  const dobCalendar = dateOfBirthCalendar ?? inferKycDobCalendar(kyc);
  const dobValue =
    dobCalendar === "BS"
      ? kyc?.dateOfBirthBS
      : kyc?.dateOfBirth
        ? moment(kyc.dateOfBirth).format("YYYY-MM-DD")
        : undefined;
  const badgeColor =
    {
      VERIFIED: "bg-green-100 text-green-600",
      PENDING: "bg-[#FFF3D6] text-[#8E4B10]",
      FAILED: "bg-red-100 text-red-600",
      REJECTED: "bg-red-100 text-red-600",
    }[kyc?.status as "VERIFIED" | "PENDING" | "FAILED" | "REJECTED"] ?? "bg-gray-100 text-gray-600";

  return (
    <div
      className={`relative flex w-full max-w-[875px] flex-col rounded-2xl gap-6 border-0 bg-white px-0 py-6 shadow-[0px_12px_40px_0px_#0B1C300D] sm:border sm:border-[#D9D9D9] sm:px-6 ${
        showActions ? "m-0 sm:m-auto sm:min-h-[804px]" : "mx-0 sm:mx-auto"
      }`}
    >
      {showStatusBadge && (
        <div className={`absolute right-5 top-5 px-3 py-1 text-xs rounded-full ${badgeColor}`}>
          {kyc?.status || "STATUS"}
        </div>
      )}

      <div className="flex flex-col items-center gap-2 text-center">
        {showActions && (
          <div className="flex w-full flex-col items-start gap-[5px] text-left sm:items-center sm:text-center">
            <span className="text-3xl font-semibold text-[#1F2937] sm:text-[28px]">
              Review Details
            </span>
            <span className="text-left text-base text-[#6B7280]">
              Please review your information before final submission.
            </span>
          </div>
        )}

        <div className="mt-4 flex flex-col items-center gap-3">
          <span className="text-sm text-black/88">Profile image</span>
          {kyc?.displayPicture ? (
            <div
              className="h-[92px] w-[92px] overflow-hidden rounded-xl border border-[#C3C6D780] sm:h-[114px] sm:w-[116px]
            [&_.ant-image]:!h-full [&_.ant-image]:!w-full
            [&_.ant-image-img]:!h-full [&_.ant-image-img]:!w-full
            [&_.ant-image-img]:!object-cover
            "
            >
              <ViewFile
                name={[kyc.displayPicture]}
                canPreview
                className="h-full w-full rounded-xl object-cover"
              />
            </div>
          ) : (
            <div className="flex h-[92px] w-[92px] items-center justify-center rounded-2xl bg-gray-100 text-xl font-semibold text-gray-500 sm:h-[88px] sm:w-[88px]">
              {initials || "N/A"}
            </div>
          )}
        </div>
      </div>

      <div>
        <SectionTitle title="Personal Information" />
        <div className="mt-4 grid w-full grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-12 sm:gap-y-[32px]">
          <ReviewField label="Full Name" value={kyc?.legalName} />
          <ReviewField label="Gender" value={formatReviewValue(kyc?.gender, true)} />
          <ReviewField
            label={dobCalendar === "BS" ? "Date Of Birth (BS)" : "Date Of Birth (AD)"}
            value={dobValue}
          />
          <ReviewField label="Phone Number" value={displayPhone} />
        </div>
      </div>

      <div>
        <SectionTitle title="Document Details" />
        <div className="mt-4 flex flex-col gap-5">
          <ReviewField label="Document Type" value={formatReviewValue(kyc?.documentType, true)} />
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <DocumentPreview label="Front Image" src={kyc?.frontImage} />
            <DocumentPreview label="Back Image" src={kyc?.backImage} />
          </div>
        </div>
      </div>

      {showActions && (
        <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-5">
          <MyButton
            name="Edit Details"
            htmlType="button"
            variant="text"
            color="primary"
            className="!h-auto !px-1 !py-0 !text-sm !font-semibold !text-[#004AC6] hover:!bg-transparent hover:!border-transparent hover:!text-[#004AC6] focus:!bg-transparent active:!bg-transparent"
            onClick={onEditDetails}
          />
          <MyButton
            name={submitLabel}
            htmlType="submit"
            className="!rounded-lg !border-[#111827] !bg-[#111827] !px-5 !text-white hover:!border-black hover:!bg-black"
          />
        </div>
      )}
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-gray-300">
      <span className="whitespace-nowrap text-base font-semibold">{title}</span>
    </div>
  );
}

function ReviewField({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[13px] text-[#6B7280] sm:text-sm">{label}</span>
      <span className="text-sm font-medium sm:text-base">{value || "N/A"}</span>
    </div>
  );
}

function DocumentPreview({ label, src }: { label: string; src?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] text-[#6B7280] sm:text-sm">{label}</span>
      {src ? (
        <div className="h-[132px] w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50 sm:h-[200px]">
          <ViewFile
            name={[src]}
            canPreview
            wrapperClassName="h-full w-full"
            className="h-full w-full rounded-lg object-cover"
          />
        </div>
      ) : (
        <div className="flex h-[132px] w-full items-center justify-center rounded-lg border border-dashed border-gray-200 bg-gray-50 text-sm text-gray-400 sm:h-[200px] sm:rounded-2xl">
          N/A
        </div>
      )}
    </div>
  );
}

function formatReviewValue(value?: string, uppercase = false) {
  if (!value) return undefined;
  return uppercase ? value.toUpperCase() : value;
}

function getRemarkItems(remarks?: string) {
  return (
    remarks
      ?.split(/\r?\n/)
      .map((line) => line.replace(/^(\d+[\).\s-]*|[-*•]\s*)/, "").trim())
      .filter(Boolean) ?? []
  );
}

function getInitials(name = "") {
  const words = name
    .split(" ")
    .map((word) => word.trim())
    .filter(Boolean);

  return words
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default MyKycPage;
