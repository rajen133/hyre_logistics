import type { ReactNode } from "react";
import { GenderEnum, IKyc, IKycFormValues, KycDocumentTypeEnum, KycStatusEnum } from "interfaces";
import * as yup from "yup";

export function slugToLabel(slug: string): string {
  return slug
    .replace(/[-_]+/g, " ") // Replace hyphens and underscores with spaces
    .toLowerCase() // Convert the whole string to lowercase
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize each word
}

const normalizeDateValue = (value?: string | Date) => {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return "";
  // Use UTC parts to avoid timezone shift (API stores dates as UTC midnight)
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}T00:00`;
};

const phoneValidation = yup
  .string()
  .required("Enter a valid phone number (7-15 digits)")
  .test("phone-valid", "Enter a valid phone number (7-15 digits)", (value) => {
    if (!value) return false;
    if (!/^\+?[0-9]+$/.test(value)) return false;
    const digits = value.replace(/[^0-9]/g, "");
    return digits.length >= 7 && digits.length <= 15;
  });

const otpValidation = yup
  .string()
  .required("OTP is required")
  .matches(/^[0-9]+$/, "OTP must contain only numbers (0-9)")
  .length(6, "OTP must be exactly 6 digits");

export const KYCFormik = {
  initialValue: (values?: Partial<IKyc>): IKycFormValues => {
    return {
      ...(values?.customer?._id ? { customerID: values?.customer?._id } : {}),
      phone: values?.phone || "",
      otp: "",
      legalName: values?.legalName || "",
      displayPicture: values?.displayPicture || "",
      gender: values?.gender || GenderEnum.MALE,
      dateOfBirth: normalizeDateValue(values?.dateOfBirth),
      documentNumber: values?.documentNumber || "",
      documentType: values?.documentType || KycDocumentTypeEnum.CITIZENSHIP,
      frontImage: values?.frontImage || "",
      backImage: values?.backImage || "",
      issuedPlace: values?.issuedPlace || "",
      issuedDate: normalizeDateValue(values?.issuedDate),
      expiryDate: normalizeDateValue(values?.expiryDate),
    };
  },
  validationSchema: (isOtpStep = false) =>
    yup.object().shape({
      phone: phoneValidation,
      legalName: yup.string().required(" "),
      // displayPicture: yup.string().required(" "),
      gender: yup.string().required(" "),
      dateOfBirth: yup.string().required(" "),
      documentType: yup.string().required(" "),
      frontImage: yup.string().required(" "),
      backImage: yup.string().required(" "),
      otp: isOtpStep ? otpValidation : yup.string().notRequired(),
      // documentNumber: yup.string().required(" "),
      // issuedPlace: yup.string().required(" "),
      // issuedDate: yup.string().required(" "),
      // expiryDate: yup.string().required(" "),
    }),
};

export { phoneValidation, otpValidation };

export const KYC_MESSAGE: Record<
  KycStatusEnum,
  { title: string; description: ReactNode; color: string }
> = {
  NOT_SUBMITTED: {
    title: "Not Submitted",
    description:
      "Your KYC has not been submitted yet. Please complete the required details to proceed.",
    color: "#A0A0A0",
  },
  VERIFIED: {
    title: "KYC Approved",
    description:
      "Your KYC has been successfully verified. You can now access all available features.",
    color: "#4CAF50",
  },
  REJECTED: {
    title: "KYC Rejected",
    description: (
      <div className="flex flex-col">
        <span className="text-sm text-[#6B7280]">
          Your KYC was rejected. Please review the reason and resubmit.
        </span>
        <ul className="list-disc pl-6 text-sm text-[#6B7280]">
          <li>Image is blurry</li>
          <li>Same ID used for multiple accounts</li>
          <li>Date of birth does not match</li>
        </ul>
      </div>
    ),
    color: "#F44336",
  },
  FAILED: {
    title: "Failed",
    description: "There was an error while processing your KYC. Please try submitting it again.",
    color: "#FF9800",
  },
  PENDING: {
    title: "KYC under review",
    description: "Your KYC is under review and notify you once process is complete.",
    color: "#FFC107",
  },
};
