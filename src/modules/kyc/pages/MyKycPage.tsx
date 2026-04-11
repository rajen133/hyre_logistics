import React, { useContext, useEffect, useRef } from "react";
import { LoadingAnimation, PageTemplate, ViewFile } from "components";
import { PageLinks } from "constant";
import { KycContext } from "context";
import { useAuthorization, useQueryParams } from "hooks";
import { AppIconType, KycStatusEnum } from "interfaces";
import { useNavigate } from "react-router-dom";
import { getIconsHandler } from "utils";
import { Alert } from "antd";
import { KYC_MESSAGE } from "../helpers";
import moment from "moment";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";

function MyKycPage() {
  const { getMyKycHandler, isMyKycLoading, myKyc } = useContext(KycContext);
  const { kycStatus } = useAuthorization();
  const { trackKycStatusChanged } = useHyreAnalytics();
  const navigate = useNavigate();
  const isSubmitted = kycStatus !== KycStatusEnum.NOT_SUBMITTED;
  const lastTrackedStatusRef = useRef<KycStatusEnum | null>(null);

  useEffect(() => {
    void (async () => {
      if (isSubmitted) {
        await kycContext.getMyKycHandler();
      } else {
        navigate(PageLinks.kyc.edit);
      }
    })();
  }, [isSubmitted, kycContext, navigate]);

  useEffect(() => {
    if (!kycContext.myKyc?.status || lastTrackedStatusRef.current === kycContext.myKyc.status)
      return;
    lastTrackedStatusRef.current = kycContext.myKyc.status;
    trackKycStatusChanged({ kycStatus: kycContext.myKyc.status });
  }, [kycContext.myKyc?.status, trackKycStatusChanged]);

  const { getResponsiveBackLink } = useQueryParams();
  const message = KYC_MESSAGE?.[kycContext.myKyc?.status];
  const EditIcon = getIconsHandler(AppIconType.EDIT);

  const badgeColor =
    {
      VERIFIED: "bg-green-100 text-green-600",
      PENDING: "bg-yellow-100 text-yellow-700",
      FAILED: "bg-red-100 text-red-600",
      REJECTED: "bg-red-100 text-red-600",
    }[kycContext.myKyc?.status as "VERIFIED" | "PENDING" | "FAILED" | "REJECTED"] ??
    "bg-gray-100 text-gray-600";

  const getInitials = (name = "") => {
    const words = name.split(" ");
    return words
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <PageTemplate backLink={getResponsiveBackLink()} title="My KYC">
      {kycContext.isMyKycLoading ? (
        <div className="flex items-center justify-center h-full">
          <LoadingAnimation />
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          <Alert
            showIcon
            type={
              kycContext.myKyc?.status === "VERIFIED"
                ? "success"
                : kycContext.myKyc?.status === "FAILED"
                  ? "error"
                  : "warning"
            }
            description={
              <div className="flex flex-col gap-1">
                <span>{message?.description}</span>
                {kycContext.myKyc?.status !== KycStatusEnum.VERIFIED &&
                  kycContext.myKyc?.adminRemarks && (
                    <span className="text-red-500">
                      Admin remarks: {kycContext.myKyc?.adminRemarks}
                    </span>
                  )}
              </div>
            }
            message={
              <div className="flex items-center justify-between">
                <span>{message?.title}</span>
                {kycContext.myKyc?.status !== KycStatusEnum.VERIFIED && (
                  <div
                    className="cursor-pointer hover:text-blue-600"
                    onClick={() => navigate(PageLinks.kyc.edit)}
                  >
                    <EditIcon />
                  </div>
                )}
              </div>
            }
          />

          <div className="rounded-xl border bg-white p-5 flex flex-col gap-6 animate-fade-in">
            <div className="flex flex-col items-center gap-2 relative">
              {kycContext.myKyc?.displayPicture ? (
                <ViewFile name={[kycContext.myKyc?.displayPicture]} />
              ) : (
                <div className="w-24 h-24 rounded-full border flex items-center justify-center bg-gray-100 text-gray-500 text-xl font-semibold">
                  {getInitials(kycContext.myKyc?.legalName)}
                </div>
              )}
              <div className="font-medium text-lg">{kycContext.myKyc?.legalName || "N/A"}</div>
              {kycContext.myKyc?.phone ? (
                <div className="text-gray-500 text-sm">Phone: {kycContext.myKyc.phone}</div>
              ) : (
                <div className="text-gray-400 text-sm italic">Phone: N/A</div>
              )}
              <div
                className={`absolute top-0 right-0 px-3 py-1 text-xs rounded-full ${badgeColor}`}
              >
                {kycContext.myKyc?.status || "STATUS"}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-semibold text-base border-b pb-1">Personal Information</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Info label="Gender" value={kycContext.myKyc?.gender} />
                <Info
                  label="Date of Birth"
                  value={
                    kycContext.myKyc?.dateOfBirth
                      ? moment(kycContext.myKyc.dateOfBirth).format("YYYY-MM-DD")
                      : undefined
                  }
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-semibold text-base border-b pb-1">Document Details</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Info label="Document Type" value={kycContext.myKyc?.documentType} />
                <div className="flex gap-4">
                  <div className="flex-1">
                    <span className="text-sm text-gray-500">Front Image</span>
                    {kycContext.myKyc?.frontImage ? (
                      <ViewFile name={[kycContext.myKyc?.frontImage]} />
                    ) : (
                      <div className="rounded border mt-1 w-full h-32 flex items-center justify-center text-gray-400 text-sm">
                        N/A
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <span className="text-sm text-gray-500">Back Image</span>
                    {kycContext.myKyc?.backImage ? (
                      <ViewFile name={[kycContext.myKyc?.backImage]} />
                    ) : (
                      <div className="rounded border mt-1 w-full h-32 flex items-center justify-center text-gray-400 text-sm">
                        N/A
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageTemplate>
  );
}

function Info({ label, value }: { label: string; value: string | undefined }) {
  return (
    <div className="flex flex-col">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-base font-medium text-gray-800">{value || "N/A"}</span>
    </div>
  );
}

export default MyKycPage;
