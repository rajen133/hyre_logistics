import type { ReactNode } from "react";
import { GenderEnum, IKyc, IKycFormValues, KycDocumentTypeEnum, KycStatusEnum } from "interfaces";
import * as yup from "yup";

export type DobCalendar = "AD" | "BS";

export function slugToLabel(slug: string): string {
  return slug
    .replace(/[-_]+/g, " ") // Replace hyphens and underscores with spaces
    .toLowerCase() // Convert the whole string to lowercase
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize each word
}

const kycDobCalendarKey = (uid: string) => `kycDobCalendar:${uid}`;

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

export function saveKycDobCalendar(uid: string, value: DobCalendar) {
  sessionStorage.setItem(kycDobCalendarKey(uid), value);
}

export function loadKycDobCalendar(uid: string): DobCalendar | null {
  const value = sessionStorage.getItem(kycDobCalendarKey(uid));
  return value === "AD" || value === "BS" ? value : null;
}

export function clearKycDobCalendar(uid: string) {
  sessionStorage.removeItem(kycDobCalendarKey(uid));
}

export function inferKycDobCalendar(values?: {
  dateOfBirth?: string | Date | null;
  dateOfBirthBS?: string | null;
}) {
  return values?.dateOfBirthBS && !values?.dateOfBirth ? "BS" : "AD";
}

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
      dateOfBirthBS: values?.dateOfBirthBS || "",
      documentNumber: values?.documentNumber || "",
      documentType: values?.documentType || KycDocumentTypeEnum.CITIZENSHIP,
      frontImage: values?.frontImage || "",
      backImage: values?.backImage || "",
      issuedPlace: values?.issuedPlace || "",
      issuedDate: normalizeDateValue(values?.issuedDate),
      expiryDate: normalizeDateValue(values?.expiryDate),
    };
  },
  validationSchema: ({
    requirePhone = false,
    isOtpStep = false,
  }: {
    requirePhone?: boolean;
    isOtpStep?: boolean;
  } = {}) =>
    yup.object().shape({
      phone: requirePhone ? phoneValidation : yup.string().notRequired(),
      legalName: yup.string().required(" "),
      // displayPicture: yup.string().required(" "),
      gender: yup.string().required(" "),
      dateOfBirth: yup.string().required(" "),
      dateOfBirthBS: yup.string().required(" "),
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
    description: "Your KYC was rejected. Please review the reason and resubmit.",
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
    color: "#8E4B10",
  },
};
