import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { MyFile, MyInput, PageTemplate, MyButton, ViewFile } from "components";
import { ApiUrl, PageLinks } from "constant";
import { Form, Formik, useField, useFormikContext } from "formik";
import { KYCFormik, otpValidation, phoneValidation } from "../helpers";
import {
  CountryPhoneCodes,
  getGenderOptions,
  getKycDocumentTypeOptions,
  getPhoneWithCountryCode,
} from "utils";
import { useAuthorization, useApiManager, useQueryParams, useScreenSize } from "hooks";
import {
  AppIconType,
  CountryType,
  type ICustomerSettings,
  KycStatusEnum,
  type IKyc,
  type IKycFormValues,
} from "interfaces";
import { getIconsHandler } from "utils";
import {
  PhoneIcon,
  PersonalDetailsIcon,
  ReviewIcon,
  ClockIcon,
  KycTickIcon,
  FrontImageIcon,
  BackImageIcon,
  FrontImageMobile,
  BackImageMobile,
  PhoneVerificationTick,
} from "components/icons";
import { useNavigate } from "react-router-dom";
import { useAppContext, KycContext } from "context";
import { Api } from "services";
import moment from "moment";
import dayjs from "dayjs";
import * as yup from "yup";
import { useLocation } from "react-router-dom";
import { useHyreAnalytics } from "../../../hooks/useHyreAnalytics";
import FormikValidationAnalytics from "../../../components/analytics/FormikValidationAnalytics";
import { KycReviewSummary } from "./MyKycPage";
import { inferKycDobCalendar, loadKycDobCalendar, saveKycDobCalendar } from "../helpers";
import type { SVGProps } from "react";
import PhoneVerificationImage from "assets/phone_verification.png";

type KycFlowStep = "phone" | "otp" | "form" | "review";
const OTP_COUNTDOWN_SECONDS = 2 * 60 + 45;
const PHONE_CONFIRMATION_TRANSITION_MS = 280;
const phoneVerificationItems = [
  "Activity Tracking & Transparency",
  "Enhanced Security",
  "Access wallet and transactions",
  "Receive important security alerts",
];

const getPhoneCountryOptions = () => Object.values(CountryType);

const getKycDobDefaultPickerValue = () => {
  const today = dayjs();
  const year2010SameMonth = today.year(2010).date(1);
  const safeDay = Math.min(today.date(), year2010SameMonth.daysInMonth());

  return year2010SameMonth.date(safeDay);
};

const kycFormKey = (uid: string) => `kycFormValues:${uid}`;
const kycOtpKey = (uid: string) => `kycOtpSentAt:${uid}`;
const kycStepKey = (uid: string) => `kycFlowStep:${uid}`;
const kycPhoneCountryKey = (uid: string) => `kycPhoneCountry:${uid}`;

function saveOtpSentAt(uid: string) {
  sessionStorage.setItem(kycOtpKey(uid), Date.now().toString());
}

function loadRemainingOtpSeconds(uid: string): number {
  const raw = sessionStorage.getItem(kycOtpKey(uid));
  if (!raw) return 0;
  const elapsed = Math.floor((Date.now() - Number(raw)) / 1000);
  return Math.max(0, OTP_COUNTDOWN_SECONDS - elapsed);
}

function saveKycFormValues(uid: string, values: IKycFormValues) {
  const { otp, ...rest } = values;
  sessionStorage.setItem(kycFormKey(uid), JSON.stringify(rest));
}

function loadKycFormValues(uid: string): Partial<IKycFormValues> | null {
  try {
    const raw = sessionStorage.getItem(kycFormKey(uid));
    return raw ? (JSON.parse(raw) as Partial<IKycFormValues>) : null;
  } catch {
    return null;
  }
}

function saveKycPhoneCountry(uid: string, country: CountryType) {
  sessionStorage.setItem(kycPhoneCountryKey(uid), country);
}

function loadKycPhoneCountry(uid: string): CountryType | null {
  const raw = sessionStorage.getItem(kycPhoneCountryKey(uid));
  return raw && Object.values(CountryType).includes(raw as CountryType)
    ? (raw as CountryType)
    : null;
}

function clearKycStorage(uid: string) {
  sessionStorage.removeItem(kycFormKey(uid));
  sessionStorage.removeItem(kycOtpKey(uid));
  sessionStorage.removeItem(kycStepKey(uid));
}

function FormikPersist({ uid, active }: { uid: string; active: boolean }) {
  const { values } = useFormikContext<IKycFormValues>();
  const prevValuesRef = useRef<IKycFormValues | null>(null);
  useEffect(() => {
    if (prevValuesRef.current === null) {
      prevValuesRef.current = values;
      return;
    }
    if (active && prevValuesRef.current !== values) {
      prevValuesRef.current = values;
      saveKycFormValues(uid, values);
    }
  }, [uid, active, values]);
  return null;
}

function formatOtpCountdown(totalSeconds: number) {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (safeSeconds % 60).toString().padStart(2, "0");

  return `${minutes}:${seconds}`;
}

function getInitialKycFlowStep({
  savedStep,
  requirePhoneVerification,
  allowOptionalPhoneChoice,
  openKycForm,
}: {
  savedStep: KycFlowStep | null;
  requirePhoneVerification: boolean;
  allowOptionalPhoneChoice: boolean;
  openKycForm: boolean;
}): KycFlowStep {
  if (savedStep === "review") return "review";
  if (savedStep === "form") return "form";
  if (savedStep === "otp" || savedStep === "phone") {
    if (requirePhoneVerification && !openKycForm) return savedStep;
    return "form";
  }
  if (requirePhoneVerification && !openKycForm) return "phone";
  return "form";
}

function getInitialPhoneVerificationSelection({
  savedStep,
  requirePhoneVerification,
  allowOptionalPhoneChoice,
}: {
  savedStep: KycFlowStep | null;
  requirePhoneVerification: boolean;
  allowOptionalPhoneChoice: boolean;
}) {
  if (requirePhoneVerification) return true;
  if (!allowOptionalPhoneChoice) return false;
  return savedStep === "phone" || savedStep === "otp";
}

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error && error.message ? error.message : fallback;
}

function formatPhoneCountryLabel(country: CountryType) {
  return country
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getUnsupportedPhoneCountryMessage(country: CountryType) {
  const selectedCountryLabel = formatPhoneCountryLabel(country);
  const selectedCountryCode = CountryPhoneCodes[country];

  return `Phone verification for ${selectedCountryLabel}${
    selectedCountryCode ? ` (${selectedCountryCode})` : ""
  } is not available yet. For now, please use a Nepal (+977) number. We're working to support more countries soon.`;
}

function getPhoneValidationMessage(country: CountryType) {
  return country === CountryType.NEPAL
    ? "Enter a valid Nepali phone number starting with 97 or 98"
    : getUnsupportedPhoneCountryMessage(country);
}

async function validatePhoneForCountry(value: string | undefined, country: CountryType) {
  await phoneValidation.validate(value);

  if (country !== CountryType.NEPAL) {
    throw new Error(getUnsupportedPhoneCountryMessage(country));
  }

  const digits = String(value || "").replace(/\D/g, "");
  if (digits.length !== 10 || !/^9[78]/.test(digits)) {
    throw new Error(getPhoneValidationMessage(country));
  }
}

function focusPhoneInput() {
  const phoneInput = document.querySelector<HTMLInputElement>('input[name="phone"]');
  if (!phoneInput) return;
  phoneInput.focus();
  phoneInput.select();
}

type KycPhoneInputProps = React.ComponentProps<typeof MyInput> & {
  supportedCountry: CountryType;
  onUnsupportedCountrySelected?: (country: CountryType) => void;
};

function withPhoneCountryPrompt(Component: typeof MyInput) {
  return function PhoneInputWithCountryPrompt({
    supportedCountry,
    onPhoneCountryChange,
    onUnsupportedCountrySelected,
    ...props
  }: KycPhoneInputProps) {
    return (
      <Component
        {...props}
        onPhoneCountryChange={(country) => {
          if (country !== supportedCountry) {
            onUnsupportedCountrySelected?.(country);
            return;
          }
          onPhoneCountryChange?.(country);
        }}
      />
    );
  };
}

const KycPhoneInput = withPhoneCountryPrompt(MyInput);

type KycUploadFileProps = {
  name: "frontImage" | "backImage";
  label?: string;
  Icon: React.ComponentType<SVGProps<SVGSVGElement>>;
  previewBoxClassName?: string;
};

function KycUploadFile({
  name,
  label,
  Icon,
  previewBoxClassName = "h-[200px]",
}: KycUploadFileProps) {
  const [field, meta, helpers] = useField<string>(name);
  const { submitCount } = useFormikContext<IKycFormValues>();
  const { isSmScreen } = useScreenSize();
  const { uploadFileHandler, deleteFileHandler } = useApiManager();
  const {
    handler: { withLoading, setError },
  } = useAppContext();
  const DeleteIcon = getIconsHandler(AppIconType.DELETE);
  const inputRef = useRef<HTMLInputElement>(null);
  const value = field?.value;
  const isError = Boolean(meta?.error && (meta?.touched || submitCount > 0));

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
      <span className="hidden text-sm font-medium text-gray-700 sm:block">{label}</span>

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
        className={`relative w-full overflow-hidden rounded-xl transition hover:opacity-95 ${previewBoxClassName} ${
          value ? "bg-white" : isError ? "bg-[#EFF3FF] ring-1 ring-red-500" : "bg-[#EFF3FF]"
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
          <div
            className="relative h-full w-full"
            onClick={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <ViewFile
              className="h-full w-full rounded-xl object-cover"
              name={[value]}
              onError={() => {
                if (value) {
                  helpers.setValue("");
                }
              }}
            />
            <button
              type="button"
              onClick={onDeleteHandler}
              className="absolute right-3 top-3 rounded-md bg-red-600 p-2 text-white shadow-md"
            >
              <DeleteIcon />
            </button>
          </div>
        ) : isSmScreen ? (
          <Icon className="block h-full w-full" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1 px-2 text-center sm:px-0">
            <Icon className="block h-7 w-7 sm:h-full sm:w-full" />
            <div className="sm:hidden">
              <div className="text-xs font-medium text-[#1F2937]">{label}</div>
              <div className="text-[10px] text-[#94A3B8]">JPG, PNG (Max 5MB)</div>
            </div>
          </div>
        )}
      </div>

      {isError && <span className="text-xs text-red-500">{meta.error}</span>}
    </div>
  );
}

function OtpVerificationCard({
  phoneCountry,
  countdownSeconds,
  onOtpSent,
  onHashReceived,
}: {
  phoneCountry: CountryType;
  countdownSeconds: number;
  onOtpSent: () => void;
  onHashReceived?: (hash: string) => void;
}) {
  const { values } = useFormikContext<IKycFormValues>();
  const handleResendOtp = useSendOtpRequest({ onOtpSent, phoneCountry, onHashReceived });
  const phone = values?.phone?.trim() || "";
  const displayPhone = phone ? getPhoneWithCountryCode(phone, phoneCountry) : "";

  return (
    <div className="flex w-full max-w-full flex-col gap-4 overflow-hidden rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] p-4 text-left sm:max-w-[520px] sm:gap-6">
      <div className="flex flex-col gap-1">
        <span className="block text-sm font-semibold text-[#6B7280]">Enter Verification Code</span>

        <span className="block text-sm leading-5 text-[#6B7280] sm:whitespace-nowrap">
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

      <div className="flex flex-col gap-2 text-[10px] leading-4 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
        <span className="flex items-center gap-[5px] text-[#6B7280]">
          <ClockIcon />
          <span className="whitespace-nowrap">Code expires in</span>
          <span className="whitespace-nowrap font-semibold text-[#004AC6]">
            {formatOtpCountdown(countdownSeconds)}
          </span>
        </span>

        <button
          type="button"
          onClick={countdownSeconds <= 0 ? handleResendOtp : undefined}
          disabled={countdownSeconds > 0}
          className={`flex items-center gap-[5px] font-semibold text-[#004AC6] ${
            countdownSeconds > 0 ? "cursor-not-allowed opacity-60" : ""
          }`}
        >
          <span>Didn&apos;t receive code?</span>
          <span className="hover:underline">Resend OTP</span>
        </button>
      </div>
    </div>
  );
}

function useSendOtpRequest({
  onProceed,
  onOtpSent,
  phoneCountry,
  onHashReceived,
}: {
  onProceed?: () => void;
  onOtpSent: () => void;
  phoneCountry: CountryType;
  onHashReceived?: (hash: string) => void;
}) {
  const { values, setFieldError, setFieldTouched } = useFormikContext<IKycFormValues>();
  const { putApi } = Api();
  const {
    handler: { setError },
  } = useAppContext();

  const handleSendOtp = async () => {
    await setFieldTouched("phone", true, false);
    try {
      await validatePhoneForCountry(values?.phone, phoneCountry);
      setFieldError("phone", undefined as unknown as string);
      const res = await putApi(ApiUrl.user.put_requestPhoneOTP, {
        phone: values?.phone?.trim(),
      });
      const hash = res?.data?.hash;
      if (hash && typeof onHashReceived === "function") {
        onHashReceived(hash);
      }
      await setFieldTouched("phone", false, false);
      onOtpSent();
      onProceed?.();
      return true;
    } catch (error: any) {
      const defaultMessage = getPhoneValidationMessage(phoneCountry);
      const message = error?.message || defaultMessage;
      if (message === defaultMessage || message === "Enter a valid phone number (7-15 digits)") {
        setFieldError("phone", message);
      } else {
        setError(message);
      }
      return false;
    }
  };

  return handleSendOtp;
}

function PhoneOtpConfirmationDialog({
  open,
  phone,
  phoneCountry,
  onClose,
  onEditNumber,
  onConfirm,
}: {
  open: boolean;
  phone: string;
  phoneCountry: CountryType;
  onClose: () => void;
  onEditNumber: () => void;
  onConfirm: () => Promise<boolean>;
}) {
  const { isSmScreen } = useScreenSize();
  const [shouldRender, setShouldRender] = useState(open);
  const [isEntered, setIsEntered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const displayPhone = phone ? getPhoneWithCountryCode(phone, phoneCountry) : "";

  useEffect(() => {
    if (open) {
      setShouldRender(true);
      const frameId = window.requestAnimationFrame(() => {
        setIsEntered(true);
      });

      return () => window.cancelAnimationFrame(frameId);
    }

    setIsEntered(false);
    const timeoutId = window.setTimeout(() => {
      setShouldRender(false);
      setIsEntered(false);
      setIsSubmitting(false);
    }, PHONE_CONFIRMATION_TRANSITION_MS);

    return () => window.clearTimeout(timeoutId);
  }, [open]);

  if (!shouldRender) return null;

  const handleConfirm = async () => {
    setIsSubmitting(true);
    await onConfirm();
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-[1200]">
      <button
        type="button"
        aria-label="Close phone confirmation"
        className={`absolute inset-0 bg-[#0F172A]/45 backdrop-blur-[3px] transition-opacity duration-300 ${
          isEntered ? "opacity-100" : "opacity-0"
        }`}
        onClick={isSubmitting ? undefined : onClose}
      />

      <div
        className={`absolute inset-x-0 flex justify-center px-3 pointer-events-none ${
          isSmScreen ? "bottom-0 pb-0" : "top-1/2 -translate-y-1/2 sm:px-4"
        }`}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="phone-otp-confirmation-title"
          className={`pointer-events-auto relative w-full overflow-hidden border border-[#DBEAFE] bg-white shadow-[0px_24px_80px_0px_#0F172A26] transition-all duration-300 ${
            isSmScreen
              ? `rounded-t-[28px] px-5 pb-5 pt-3 ${
                  isEntered ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`
              : `max-w-[460px] rounded-[28px] p-6 ${
                  isEntered
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-4 scale-[0.98] opacity-0"
                }`
          }`}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#2563EB]/10 blur-3xl" />
            <div className="absolute -left-8 bottom-0 h-32 w-32 rounded-full bg-[#93C5FD]/20 blur-3xl" />
          </div>

          <div className="relative z-10 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB] shadow-[0px_8px_24px_0px_#2563EB33]">
                  <PhoneIcon />
                </div>
                <div className="text-left">
                  <div
                    id="phone-otp-confirmation-title"
                    className="text-lg font-semibold leading-6 text-[#0F172A]"
                  >
                    Confirm phone number
                  </div>
                  <div className="text-sm leading-5 text-[#64748B]">
                    We&apos;ll send a 6-digit OTP to this number.
                  </div>
                </div>
              </div>

              {!isSmScreen ? (
                <button
                  type="button"
                  onClick={isSubmitting ? undefined : onClose}
                  className="rounded-full p-2 text-[#94A3B8] transition hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                >
                  <span className="block text-lg leading-none">&times;</span>
                </button>
              ) : null}
            </div>

            {isSmScreen ? <div className="mx-auto h-1.5 w-12 rounded-full bg-[#CBD5E1]" /> : null}

            <div className="rounded-[24px] border border-[#DBEAFE] bg-[linear-gradient(135deg,#EFF6FF_0%,#FFFFFF_65%)] p-4 shadow-[inset_0_1px_0_0_#FFFFFF]">
              <div className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#2563EB]">
                OTP Destination
              </div>
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-[0px_10px_30px_0px_#2563EB14]">
                <div>
                  <div className="text-xs text-[#64748B]">Phone number</div>
                  <div className="text-[22px] font-semibold tracking-[0.01em] text-[#0F172A]">
                    {displayPhone}
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
                  <KycTickIcon />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-left text-sm leading-5 text-[#475569]">
              Make sure you can receive SMS on this number right now. If it&apos;s wrong, edit it
              before continuing.
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={isSubmitting ? undefined : onEditNumber}
                className="inline-flex h-8 items-center justify-center rounded-2xl border border-[#CBD5E1] bg-white px-5 py-4 text-sm font-semibold text-[#0F172A] transition hover:border-[#94A3B8] hover:bg-[#F8FAFC]"
              >
                Edit number
              </button>

              <button
                type="button"
                onClick={() => {
                  void handleConfirm();
                }}
                disabled={isSubmitting}
                className={`inline-flex h-8 min-w-[156px] items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-semibold text-white shadow-[0px_12px_30px_0px_#0F172A33] transition ${
                  isSubmitting
                    ? "cursor-wait bg-[#1E293B]/70"
                    : "bg-[#0F172A] hover:-translate-y-0.5 hover:bg-black"
                }`}
              >
                {isSubmitting ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                ) : null}
                {isSubmitting ? "Sending OTP..." : "Yes, send OTP"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UnsupportedPhoneCountryDialog({
  open,
  country,
  allowSkip,
  onClose,
  onSkip,
}: {
  open: boolean;
  country: CountryType | null;
  allowSkip?: boolean;
  onClose: () => void;
  onSkip?: () => void;
}) {
  const { isSmScreen } = useScreenSize();
  const [shouldRender, setShouldRender] = useState(open);
  const [isEntered, setIsEntered] = useState(false);

  useEffect(() => {
    if (open) {
      setShouldRender(true);
      const frameId = window.requestAnimationFrame(() => {
        setIsEntered(true);
      });

      return () => window.cancelAnimationFrame(frameId);
    }

    setIsEntered(false);
    const timeoutId = window.setTimeout(() => {
      setShouldRender(false);
      setIsEntered(false);
    }, PHONE_CONFIRMATION_TRANSITION_MS);

    return () => window.clearTimeout(timeoutId);
  }, [open]);

  if (!shouldRender || !country) return null;

  return (
    <div className="fixed inset-0 z-[1200]">
      <button
        type="button"
        aria-label="Close unsupported country dialog"
        className={`absolute inset-0 bg-[#0F172A]/45 backdrop-blur-[3px] transition-opacity duration-300 ${
          isEntered ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div
        className={`absolute inset-x-0 flex justify-center px-3 pointer-events-none ${
          isSmScreen ? "bottom-0 pb-0" : "top-1/2 -translate-y-1/2 sm:px-4"
        }`}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="unsupported-phone-country-title"
          className={`pointer-events-auto relative w-full overflow-hidden border border-[#DBEAFE] bg-white shadow-[0px_24px_80px_0px_#0F172A26] transition-all duration-300 ${
            isSmScreen
              ? `rounded-t-[28px] px-5 pb-5 pt-3 ${
                  isEntered ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`
              : `max-w-[460px] rounded-[28px] p-6 ${
                  isEntered
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-4 scale-[0.98] opacity-0"
                }`
          }`}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#2563EB]/10 blur-3xl" />
            <div className="absolute -left-8 bottom-0 h-32 w-32 rounded-full bg-[#93C5FD]/20 blur-3xl" />
          </div>

          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] shadow-[0px_8px_24px_0px_#2563EB33]">
                <PhoneIcon />
              </div>
              <div className="flex-1 text-left">
                <div
                  id="unsupported-phone-country-title"
                  className="text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0F172A]"
                >
                  Phone verification unavailable
                </div>
                <div className="mt-2 text-[15px] leading-7 text-[#64748B]">
                  {getUnsupportedPhoneCountryMessage(country)}
                </div>
              </div>
            </div>

            {isSmScreen ? <div className="mx-auto h-1.5 w-12 rounded-full bg-[#CBD5E1]" /> : null}
            <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 min-w-[144px] items-center justify-center rounded-[20px] border border-[#CBD5E1] bg-white px-6 text-[15px] font-semibold text-[#0F172A] transition hover:border-[#94A3B8] hover:bg-[#F8FAFC]"
              >
                Use Nepal (+977)
              </button>
              {allowSkip && onSkip ? (
                <button
                  type="button"
                  onClick={onSkip}
                  className="inline-flex h-8 min-w-[144px] items-center justify-center rounded-[20px] bg-[#0F172A] px-8 text-[15px] font-semibold text-white shadow-[0px_12px_30px_0px_#0F172A33] transition hover:-translate-y-0.5 hover:bg-black"
                >
                  Skip for now
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SendOtpButton({
  onProceed,
  onOtpSent,
  phoneCountry,
  onHashReceived,
}: {
  onProceed: () => void;
  onOtpSent: () => void;
  phoneCountry: CountryType;
  onHashReceived?: (hash: string) => void;
}) {
  const { values, setFieldError, setFieldTouched } = useFormikContext<IKycFormValues>();
  const handleSendOtp = useSendOtpRequest({ onProceed, onOtpSent, phoneCountry, onHashReceived });
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const phone = values?.phone?.trim() || "";

  const handleEditNumber = () => {
    setIsConfirmOpen(false);
    window.setTimeout(() => {
      focusPhoneInput();
    }, PHONE_CONFIRMATION_TRANSITION_MS);
  };

  const openConfirmation = async () => {
    await setFieldTouched("phone", true, false);
    try {
      await validatePhoneForCountry(phone, phoneCountry);
      setFieldError("phone", undefined as unknown as string);
      setIsConfirmOpen(true);
    } catch (error: unknown) {
      const message = getErrorMessage(error, getPhoneValidationMessage(phoneCountry));
      setFieldError("phone", message);
    }
  };

  const handleConfirmedSendOtp = async () => {
    const didSendOtp = await handleSendOtp();
    if (didSendOtp) {
      setIsConfirmOpen(false);
    }
    return didSendOtp;
  };

  const handleRef = useRef(handleSendOtp);
  handleRef.current = async () => {
    if (isConfirmOpen) {
      return handleConfirmedSendOtp();
    }
    await openConfirmation();
    return false;
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") void handleRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isConfirmOpen, phone]);

  return (
    <>
      <MyButton
        name="Send OTP"
        type="primary"
        size="large"
        className="w-full"
        htmlType="button"
        onClick={() => {
          void openConfirmation();
        }}
      />
      <PhoneOtpConfirmationDialog
        open={isConfirmOpen}
        phone={phone}
        phoneCountry={phoneCountry}
        onClose={() => setIsConfirmOpen(false)}
        onEditNumber={handleEditNumber}
        onConfirm={handleConfirmedSendOtp}
      />
    </>
  );
}

function VerifyOtpButton({
  onProceed,
  hash,
  uid,
}: {
  onProceed: () => void;
  hash: string;
  uid: string;
}) {
  const { values, setFieldError, setFieldTouched } = useFormikContext<IKycFormValues>();
  const valuesRef = useRef(values);
  valuesRef.current = values;
  const { putApi } = Api();
  const {
    handler: { withLoading, setError },
  } = useAppContext();
  const [isVerifying, setIsVerifying] = useState(false);
  const autoSubmittedOtpRef = useRef<string | null>(null);
  const otpValue = values?.otp?.trim() ?? "";

  const handleVerifyOtp = async () => {
    if (isVerifying || !hash) return false;

    setIsVerifying(true);
    await setFieldTouched("otp", true, false);
    try {
      await otpValidation.validate(values?.otp);
      setFieldError("otp", undefined as unknown as string);
      await withLoading(async () => {
        await putApi(ApiUrl.user.put_validatePhoneOTP, {
          phone: values?.phone?.trim(),
          otp: values?.otp?.trim(),
          hash,
        });
      });
      await setFieldTouched("otp", false, false);
      saveKycFormValues(uid, {
        ...valuesRef.current,
        phone: valuesRef.current?.phone?.trim() ?? "",
      });
      onProceed();
      return true;
    } catch (error: any) {
      const message = error?.message || "OTP must be exactly 6 digits";
      if (message === "OTP must be exactly 6 digits" || message === "OTP is required") {
        setFieldError("otp", message);
      } else {
        setError(message);
      }
      return false;
    } finally {
      setIsVerifying(false);
    }
  };

  const handleRef = useRef(handleVerifyOtp);
  handleRef.current = handleVerifyOtp;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") void handleRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (otpValue.length !== 6) {
      autoSubmittedOtpRef.current = null;
      return;
    }

    if (!hash || isVerifying || autoSubmittedOtpRef.current === otpValue) {
      return;
    }

    autoSubmittedOtpRef.current = otpValue;
    void handleRef.current();
  }, [hash, isVerifying, otpValue]);

  return (
    <MyButton
      name="Verify & Continue"
      type="primary"
      size="large"
      className="w-full"
      htmlType="button"
      loading={isVerifying}
      onClick={() => {
        void handleVerifyOtp();
      }}
    />
  );
}

function VerifiedPhoneNumberCard({
  phone,
  phoneCountry,
  canChange,
  onChange,
}: {
  phone?: string;
  phoneCountry: CountryType;
  canChange: boolean;
  onChange: () => void;
}) {
  const { values } = useFormikContext<{ phone?: string }>();
  const resolvedPhone = phone?.trim() || values?.phone?.trim() || "";
  if (!resolvedPhone) {
    return null;
  }
  const displayPhone = resolvedPhone ? getPhoneWithCountryCode(resolvedPhone, phoneCountry) : "N/A";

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
    </div>
  );
}

function KycReviewStep({
  phoneCountry,
  onEditDetails,
  dateOfBirthCalendar,
}: {
  phoneCountry: CountryType;
  onEditDetails: () => void;
  dateOfBirthCalendar: "AD" | "BS";
}) {
  const { values } = useFormikContext<IKycFormValues>();

  return (
    <KycReviewSummary
      kyc={values as unknown as Partial<IKyc>}
      phoneCountry={phoneCountry}
      onEditDetails={onEditDetails}
      submitLabel="Submit"
      dateOfBirthCalendar={dateOfBirthCalendar}
    />
  );
}

function DobCalendarToggle({
  value,
  onChange,
}: {
  value: "AD" | "BS";
  onChange: (value: "AD" | "BS") => void;
}) {
  const options: Array<"AD" | "BS"> = ["BS", "AD"];

  return (
    <div className="flex items-center">
      <div className="flex h-[22px] w-[57px] items-center justify-between rounded bg-[#EFEFEF] p-1">
        {options.map((option) => {
          const selected = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => {
                if (option !== value) {
                  onChange(option);
                }
              }}
              className={`flex h-[14px] w-6 items-center justify-center rounded p-1 text-xs leading-none transition-colors ${
                selected
                  ? "bg-white text-[#111827] shadow-[0px_1px_2px_rgba(0,0,0,0.08)]"
                  : "bg-transparent text-[#111827]/80 hover:bg-white/40"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function EditKYC() {
  const location = useLocation();
  const fromAdminKycDetails =
    ((location.state ?? {}) as { fromAdminDetails?: boolean }).fromAdminDetails === true;
  const openKycForm = ((location.state ?? {}) as { openKycForm?: boolean }).openKycForm === true;
  const kycContext = useContext(KycContext);
  const getMyKycHandlerRef = useRef(kycContext.getMyKycHandler);
  const getDetailsHandlerRef = useRef(kycContext.getDetailsHandler);
  getMyKycHandlerRef.current = kycContext.getMyKycHandler;
  getDetailsHandlerRef.current = kycContext.getDetailsHandler;
  const { editId, goToKYCDetails, getKycPageLink } = useQueryParams();
  const { isSmScreen } = useScreenSize();
  const {
    handler: { getCurrentHandler },
  } = useAppContext();
  const navigate = useNavigate();
  const { kycStatus, isUser, isAdmin, userDetails, currentUserId } = useAuthorization();
  const { getApi } = Api();
  const getApiRef = useRef(getApi);
  getApiRef.current = getApi;
  const uid = currentUserId ?? "guest";
  const isPhoneVerified = Boolean(userDetails?.isPhoneVerified);
  const [customerSettings, setCustomerSettings] = useState<ICustomerSettings | null>(null);
  const [hasResolvedCustomerSettings, setHasResolvedCustomerSettings] = useState(false);
  const isPhoneVerificationMandatory =
    customerSettings?.kyc?.phoneNumberVerificationMandatory ?? true;
  const requiresPhoneVerification = isUser && !isPhoneVerified && isPhoneVerificationMandatory;
  const canOptionallyVerifyPhone = isUser && !isPhoneVerified && !isPhoneVerificationMandatory;
  const { trackFormSubmitted, trackKycStarted, trackKycSubmitted } = useHyreAnalytics();
  const isSubmitted = kycStatus !== KycStatusEnum.NOT_SUBMITTED;
  const canEdit = ![KycStatusEnum.VERIFIED, KycStatusEnum.REJECTED].includes(kycStatus);
  const didTrackKycStartRef = useRef(false);
  const [phoneOtpHash, setPhoneOtpHash] = useState("");
  const phoneCountry =
    ((userDetails as { country?: CountryType } | undefined)?.country as CountryType | undefined) ??
    CountryType.NEPAL;
  const savedPhoneCountry = useMemo(() => loadKycPhoneCountry(uid), [uid]);
  const defaultSupportedPhoneCountry =
    savedPhoneCountry === CountryType.NEPAL
      ? savedPhoneCountry
      : phoneCountry === CountryType.NEPAL
        ? phoneCountry
        : CountryType.NEPAL;
  const [selectedPhoneCountry, setSelectedPhoneCountry] = useState<CountryType>(
    defaultSupportedPhoneCountry
  );
  const lastSupportedPhoneCountryRef = useRef<CountryType>(defaultSupportedPhoneCountry);
  const [unsupportedPhoneCountry, setUnsupportedPhoneCountry] = useState<CountryType | null>(null);
  const hasManualPhoneCountryRef = useRef(Boolean(savedPhoneCountry));
  const phoneCountryOptions = useMemo(() => getPhoneCountryOptions(), []);
  const FrontDocumentIcon = isSmScreen ? FrontImageMobile : FrontImageIcon;
  const BackDocumentIcon = isSmScreen ? BackImageMobile : BackImageIcon;
  const [showEdit, setShowEdit] = useState(() => {
    if (fromAdminKycDetails) return false;

    return !isSubmitted || canEdit;
  });
  const savedKycFlowStep = sessionStorage.getItem(kycStepKey(uid)) as KycFlowStep | null;
  const [isPhoneVerificationSelected, setIsPhoneVerificationSelected] = useState(() =>
    getInitialPhoneVerificationSelection({
      savedStep: savedKycFlowStep,
      requirePhoneVerification: requiresPhoneVerification,
      allowOptionalPhoneChoice: canOptionallyVerifyPhone,
    })
  );
  const [kycFlowStep, setKycFlowStepState] = useState<KycFlowStep>(() => {
    return getInitialKycFlowStep({
      savedStep: savedKycFlowStep,
      requirePhoneVerification: requiresPhoneVerification,
      allowOptionalPhoneChoice: canOptionallyVerifyPhone,
      openKycForm,
    });
  });

  const setKycFlowStep = (step: KycFlowStep) => {
    sessionStorage.setItem(kycStepKey(uid), step);
    setKycFlowStepState(step);
  };
  const [otpCountdownSeconds, setOtpCountdownSeconds] = useState(() =>
    loadRemainingOtpSeconds(uid)
  );
  const shouldVerifyPhone = requiresPhoneVerification || isPhoneVerificationSelected;
  const showOtpVerification = shouldVerifyPhone && kycFlowStep === "otp";
  const showReview = kycFlowStep === "review";
  const showPhoneGate =
    (requiresPhoneVerification || isPhoneVerificationSelected) &&
    (kycFlowStep === "phone" || showOtpVerification);
  const showKycForm = kycFlowStep === "form" || (!showPhoneGate && !showReview);
  const currentStepIndex = showReview ? 2 : showKycForm ? 1 : 0;
  const savedFormValues = useRef(loadKycFormValues(uid));
  const initialKycSource = isAdmin
    ? kycContext.details
    : isSubmitted
      ? kycContext.myKyc
      : undefined;
  const [dobCalendar, setDobCalendar] = useState<"AD" | "BS">(
    () =>
      loadKycDobCalendar(uid) ??
      inferKycDobCalendar(savedFormValues.current || initialKycSource || undefined)
  );
  const hasManualDobSelectionRef = useRef(false);
  const dobDefaultPickerValue = useMemo(() => getKycDobDefaultPickerValue(), []);
  const validationSchema = useMemo(() => {
    const schema = KYCFormik.validationSchema({
      requirePhone: shouldVerifyPhone,
      isOtpStep: showOtpVerification,
    });
    return schema.shape({
      dateOfBirth:
        dobCalendar === "AD" ? yup.string().required(" ") : yup.string().notRequired().nullable(),
      dateOfBirthBS:
        dobCalendar === "BS" ? yup.string().required(" ") : yup.string().notRequired().nullable(),
    });
  }, [dobCalendar, shouldVerifyPhone, showOtpVerification]);
  const stepLabelBaseClass = "text-sm font-medium leading-none";
  const stepLabelActiveClass = "text-[#2563EB] font-semibold";
  const stepLabelInactiveClass = "text-[#94A3B8] font-medium";

  useEffect(() => {
    saveKycDobCalendar(uid, dobCalendar);
  }, [dobCalendar, uid]);

  useEffect(() => {
    if (hasManualPhoneCountryRef.current) return;
    setSelectedPhoneCountry(phoneCountry === CountryType.NEPAL ? phoneCountry : CountryType.NEPAL);
  }, [phoneCountry]);

  useEffect(() => {
    if (selectedPhoneCountry === CountryType.NEPAL) {
      lastSupportedPhoneCountryRef.current = selectedPhoneCountry;
    }
    saveKycPhoneCountry(uid, selectedPhoneCountry);
  }, [selectedPhoneCountry, uid]);

  useEffect(() => {
    if (loadKycDobCalendar(uid) || hasManualDobSelectionRef.current) return;
    setDobCalendar(inferKycDobCalendar(savedFormValues.current || initialKycSource || undefined));
  }, [initialKycSource, uid]);

  const initialKycValues = useMemo(() => {
    const base = KYCFormik.initialValue(
      isAdmin ? kycContext.details : isSubmitted ? kycContext.myKyc : undefined
    );
    const defaultPhone = userDetails?.phone || "";
    const saved = savedFormValues.current;
    if (!saved)
      return {
        ...base,
        phone: base.phone || defaultPhone,
      };
    return {
      ...base,
      ...saved,
      phone: saved.phone || base.phone || defaultPhone,
      otp: "",
    };
  }, [isAdmin, isSubmitted, kycContext.details, kycContext.myKyc, userDetails?.phone]);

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
    void (async () => {
      if (!isUser || isPhoneVerified) {
        setCustomerSettings(null);
        setHasResolvedCustomerSettings(true);
        return;
      }

      try {
        const res = await getApiRef.current(ApiUrl.user.get_customerSettings);
        setCustomerSettings((res?.data as ICustomerSettings | undefined) ?? null);
      } catch {
        setCustomerSettings({
          kyc: {
            phoneNumberVerificationMandatory: true,
          },
        });
      } finally {
        setHasResolvedCustomerSettings(true);
      }
    })();
  }, [isPhoneVerified, isUser]);

  useEffect(() => {
    if (!isUser || didTrackKycStartRef.current) return;
    didTrackKycStartRef.current = true;
    trackKycStarted();
  }, [isUser, trackKycStarted]);

  useEffect(() => {
    if (requiresPhoneVerification) {
      setIsPhoneVerificationSelected(true);
      return;
    }

    if (!canOptionallyVerifyPhone) {
      setIsPhoneVerificationSelected(false);
    }
  }, [canOptionallyVerifyPhone, requiresPhoneVerification]);

  useEffect(() => {
    if (openKycForm || !isUser || isPhoneVerified) return;

    if (requiresPhoneVerification) {
      if (kycFlowStep === "form") {
        setKycFlowStep("phone");
      }
      return;
    }

    if (canOptionallyVerifyPhone && kycFlowStep === "otp") return;
  }, [
    canOptionallyVerifyPhone,
    isPhoneVerified,
    isUser,
    kycFlowStep,
    openKycForm,
    requiresPhoneVerification,
    setKycFlowStep,
  ]);

  useEffect(() => {
    if (requiresPhoneVerification || canOptionallyVerifyPhone) return;
    if (kycFlowStep === "phone" || kycFlowStep === "otp") {
      setOtpCountdownSeconds(0);
      sessionStorage.removeItem(kycOtpKey(uid));
      setPhoneOtpHash("");
      setKycFlowStep("form");
    }
  }, [canOptionallyVerifyPhone, kycFlowStep, requiresPhoneVerification, uid]);

  useEffect(() => {
    if (!showOtpVerification || otpCountdownSeconds <= 0) return;

    const interval = setInterval(() => {
      setOtpCountdownSeconds((currentSeconds) => Math.max(0, currentSeconds - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [showOtpVerification, otpCountdownSeconds]);

  const submitKyc = async (values: IKycFormValues) => {
    const valuesWithoutOtp = { ...values };
    delete valuesWithoutOtp.otp;
    const payload =
      dobCalendar === "BS"
        ? {
            ...valuesWithoutOtp,
            dateOfBirth: null,
            dateOfBirthBS: valuesWithoutOtp.dateOfBirthBS || null,
            ...(editId ? { _id: editId } : {}),
          }
        : {
            ...valuesWithoutOtp,
            dateOfBirth: valuesWithoutOtp.dateOfBirth
              ? new Date(`${valuesWithoutOtp.dateOfBirth.slice(0, 10)}T12:00:00.000Z`).toISOString()
              : null,
            dateOfBirthBS: null,
            ...(editId ? { _id: editId } : {}),
          };

    trackFormSubmitted({ formName: "kyc_submit" });
    await kycContext.editHandler(payload, {
      onSuccess: async () => {
        if (isUser) {
          trackKycSubmitted();
        }
        await getCurrentHandler();
        clearKycStorage(uid);
        isUser ? navigate(PageLinks.kyc.my) : goToKYCDetails(editId);
      },
    });
  };

  const onSubmit = async (values: IKycFormValues) => {
    if (showKycForm) {
      setKycFlowStep("review");
      return;
    }

    if (!showReview) return;

    await submitKyc(values);
  };

  const handleOtpSent = () => {
    saveOtpSentAt(uid);
    setOtpCountdownSeconds(OTP_COUNTDOWN_SECONDS);
  };

  const handleChangePhone = () => {
    setOtpCountdownSeconds(0);
    sessionStorage.removeItem(kycOtpKey(uid));
    setPhoneOtpHash("");
    setKycFlowStep("phone");
  };

  const handleSkipPhoneVerification = () => {
    setIsPhoneVerificationSelected(false);
    setOtpCountdownSeconds(0);
    sessionStorage.removeItem(kycOtpKey(uid));
    setPhoneOtpHash("");
    setSelectedPhoneCountry(CountryType.NEPAL);
    setUnsupportedPhoneCountry(null);
    setKycFlowStep("form");
  };

  const canReturnToPhoneStep = isUser && !isPhoneVerified;

  const handlePhoneStepClick = () => {
    if (!canReturnToPhoneStep) return;
    setIsPhoneVerificationSelected(true);
    setKycFlowStep("phone");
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

  if (isUser && !isPhoneVerified && !hasResolvedCustomerSettings) {
    return (
      <PageTemplate
        backLink={!isSubmitted ? PageLinks?.dashboard?.list : PageLinks.kyc.my}
        title={"Submit KYC"}
      >
        <></>
      </PageTemplate>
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
        initialValues={initialKycValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        <Form
          autoComplete="off"
          className="max-h-[calc(108dvh-220px)] overflow-y-auto rounded-[24px] bg-white px-0 py-0 max-sm:[-ms-overflow-style:none] max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden sm:px-6 sm:py-2"
        >
          <FormikValidationAnalytics formName="kyc_submit" />
          <FormikPersist uid={uid} active={showKycForm || showReview} />

          {/* Stepper */}
          <div className="mx-0 mb-4 flex w-full max-w-[875px] min-h-[113px] items-center justify-between px-0 py-4 sm:m-auto sm:p-4 sm:mb-4">
            <button
              type="button"
              onClick={handlePhoneStepClick}
              disabled={!canReturnToPhoneStep}
              className={`flex flex-col items-center gap-[5px] ${
                canReturnToPhoneStep ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full sm:h-14 sm:w-14 ${
                  currentStepIndex >= 0
                    ? "bg-[#2563EB] text-white shadow-[0px_4px_6px_-4px_#2563EB4D,0px_10px_15px_-3px_#2563EB4D]"
                    : "bg-white text-[#94A3B8]"
                }`}
              >
                <PhoneIcon />
              </div>

              <span
                className={`${stepLabelBaseClass} ${
                  currentStepIndex >= 0 ? stepLabelActiveClass : stepLabelInactiveClass
                }`}
              >
                Phone
              </span>
            </button>

            <div className="mx-3 h-[50px] w-[2px] -rotate-90 self-center bg-[#E2E8F0] opacity-100 sm:mx-0 sm:h-[2px] sm:w-28 sm:rotate-0" />

            <div className="flex flex-col items-center gap-[5px]">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full sm:h-14 sm:w-14 ${
                  currentStepIndex >= 1
                    ? "bg-[#2563EB] text-white shadow-[0px_4px_6px_-4px_#2563EB4D,0px_10px_15px_-3px_#2563EB4D]"
                    : "bg-white text-[#94A3B8] border border-[#E2E8F0]"
                }`}
              >
                <PersonalDetailsIcon />
              </div>
              <span
                className={`${stepLabelBaseClass} ${
                  currentStepIndex >= 1 ? stepLabelActiveClass : stepLabelInactiveClass
                }`}
              >
                Personal Details
              </span>
            </div>

            <div className="mx-3 h-[50px] w-[2px] -rotate-90 self-center bg-[#E2E8F0] opacity-100 sm:mx-0 sm:h-[2px] sm:w-28 sm:rotate-0" />

            <div className="flex flex-col items-center gap-[5px]">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full sm:h-14 sm:w-14 ${
                  currentStepIndex >= 2
                    ? "bg-[#2563EB] text-white shadow-[0px_4px_6px_-4px_#2563EB4D,0px_10px_15px_-3px_#2563EB4D]"
                    : "bg-white text-[#94A3B8] border border-[#E2E8F0]"
                }`}
              >
                <ReviewIcon />
              </div>
              <span
                className={`${stepLabelBaseClass} ${
                  currentStepIndex >= 2 ? stepLabelActiveClass : stepLabelInactiveClass
                }`}
              >
                Review
              </span>
            </div>
          </div>

          {/* Main Content */}
          {showReview ? (
            <KycReviewStep
              phoneCountry={selectedPhoneCountry}
              onEditDetails={() => setKycFlowStep("form")}
              dateOfBirthCalendar={dobCalendar}
            />
          ) : showKycForm ? (
            <div className="mx-0 w-full max-w-[875px] rounded-2xl border-0 shadow-none sm:mx-auto md:shadow-[0px_4px_4px_0px_#0000001A]">
              <div className="flex flex-col gap-6 rounded-xl border-0 bg-white px-0 py-5 sm:px-5 md:border">
                <div
                  className="flex flex-col items-center gap-4
                     [&_label>div]:!h-[114px]
                      [&_label>div]:!w-[116px]
                      [&_label>div]:!rounded-xl
                      [&_label>div]:!border
                      [&_label>div]:!border-[#C3C6D780]
                      [&_label>div]:!overflow-hidden
                      [&_.ant-image]:!h-full
                      [&_.ant-image]:!w-full
                      [&_.ant-image-img]:!h-full
                      [&_.ant-image-img]:!w-full
                      [&_.ant-image-img]:!object-cover
                  "
                >
                  <MyFile label="Profile Image" name="displayPicture" />
                </div>

                <div className="flex flex-col gap-4">
                  <span className="border-b pb-1 text-base font-semibold">
                    Personal Information
                  </span>
                  <MyInput
                    name="legalName"
                    label="Full Name"
                    placeholder="Enter your full name"
                    isRequired
                  />
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-black/90">
                        Date of Birth <span className="text-red-500">*</span>
                      </span>
                      <DobCalendarToggle
                        value={dobCalendar}
                        onChange={(nextCalendar) => {
                          hasManualDobSelectionRef.current = true;
                          setDobCalendar(nextCalendar);
                        }}
                      />
                    </div>
                    {dobCalendar === "AD" ? (
                      <MyInput
                        name="dateOfBirth"
                        inputType="date"
                        calendarType="AD"
                        label=""
                        defaultPickerValue={dobDefaultPickerValue}
                        maxDate={moment().subtract(16, "year").toISOString()}
                        isRequired
                        allowClear
                      />
                    ) : (
                      <MyInput
                        name="dateOfBirthBS"
                        inputType="date"
                        calendarType="BS"
                        label=""
                        defaultPickerValue={dobDefaultPickerValue}
                        maxDate={moment().subtract(16, "year").toISOString()}
                        isRequired
                        allowClear
                      />
                    )}
                  </div>
                  <div className="-mt-3 text-xs text-gray-400">
                    You must be at least 16 years old.
                  </div>
                  <MyInput
                    name="gender"
                    radioOptions={getGenderOptions()}
                    inputType="radio"
                    label="Gender"
                    isRequired
                  />
                  <VerifiedPhoneNumberCard
                    phone={userDetails?.phone}
                    phoneCountry={selectedPhoneCountry}
                    canChange={canEdit}
                    onChange={() => {
                      setOtpCountdownSeconds(0);
                      setKycFlowStep("phone");
                    }}
                  />
                </div>

                <div className="flex flex-col gap-4">
                  <span className="border-b pb-1 text-base font-semibold">Document Details</span>
                  <MyInput
                    name="documentType"
                    options={getKycDocumentTypeOptions()}
                    inputType="select"
                    label="Document Type"
                    isRequired
                  />
                  <div className="flex flex-row gap-3 sm:gap-5">
                    <KycUploadFile
                      name="frontImage"
                      label="Front of Document"
                      Icon={FrontDocumentIcon}
                      previewBoxClassName="h-[131px] w-full rounded-lg sm:h-[200px]"
                    />
                    <KycUploadFile
                      name="backImage"
                      label="Back of Document"
                      Icon={BackDocumentIcon}
                      previewBoxClassName="h-[131px] w-full rounded-lg sm:h-[200px]"
                    />
                  </div>
                  {isAdmin && (
                    <div className="grid grid-cols-2 gap-5">
                      <MyInput
                        name="documentNumber"
                        label="Document Number"
                        placeholder="Enter document number"
                      />
                      <MyInput
                        name="issuedPlace"
                        label="Issued place"
                        placeholder="Enter issues place"
                      />
                      <MyInput name="issuedDate" label="Issued Date" inputType="date" />
                      <MyInput name="expiryDate" label="Expiry Date" inputType="date" />
                    </div>
                  )}
                </div>
                <MyButton name="Save & Continue" htmlType="submit" />
              </div>
            </div>
          ) : showPhoneGate ? (
            <div className="mx-0 grid w-full max-w-[875px] min-h-[690px] overflow-visible rounded-2xl border-0 bg-white shadow-[0px_12px_32px_0px_#191C1E0A] sm:mx-auto md:grid-cols-2 md:gap-0 md:overflow-hidden md:border md:border-[#D9D9D9]">
              {/* Left Info */}
              <div className="relative hidden h-full min-h-[690px] w-full overflow-hidden md:flex md:self-stretch">
                <img
                  src={PhoneVerificationImage}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-multiply"
                />
                <div className="absolute inset-0 min-h-[690px] bg-[#DDE1FF40]" />

                <div className="relative z-10 flex h-full min-h-[690px] w-full flex-col gap-4 px-6 py-10">
                  <span className="h-8 text-[24px] font-bold leading-5 text-[#191C1E]">
                    Why Phone Verification ?
                  </span>
                  <div>
                    <span className="text-sm font-normal leading-5 text-[#434656]">
                      Verifying your phone number keeps your account secure and unlocks full access
                      to the platform.
                    </span>
                  </div>

                  <div className="flex min-h-[128px] w-full flex-col gap-4">
                    {phoneVerificationItems.map((item) => (
                      <div key={item} className="flex gap-3">
                        <PhoneVerificationTick />
                        <span className="text-sm font-medium leading-5 text-[#434656]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Form */}
              <div className="flex h-full w-full flex-col items-center justify-start gap-4 border-0 px-0 py-4 text-center md:gap-5 md:border-l md:border-gray-200 md:rounded-tr-2xl md:rounded-br-2xl md:px-6 md:py-6">
                <div className="flex flex-col items-center gap-4 sm:gap-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2563EB] shadow-[0px_4px_6px_-4px_#2563EB4D,0px_10px_15px_-3px_#2563EB4D] sm:h-14 sm:w-14">
                    <PhoneIcon />
                  </div>

                  <span className="font-inter text-[20px] font-bold text-black sm:text-[24px]">
                    Phone Number Verification
                  </span>

                  <span className="max-w-full text-sm leading-5 text-gray-500 sm:max-w-sm">
                    {canOptionallyVerifyPhone
                      ? "Verify a Nepali phone number now, or skip this step and continue to Personal Details."
                      : "We'll send a one-time password (OTP) to verify your phone number and continue."}
                  </span>
                </div>

                <div className="flex w-full flex-col items-center gap-4 sm:gap-6">
                  <div className="w-full max-w-full sm:max-w-sm">
                    <KycPhoneInput
                      name="phone"
                      placeholder="Enter phone number"
                      isRequired
                      disabled={showOtpVerification}
                      inputType="phone"
                      autoComplete="off"
                      supportedCountry={CountryType.NEPAL}
                      phoneCountry={selectedPhoneCountry}
                      phoneCountryOptions={phoneCountryOptions}
                      onPhoneCountryChange={(country) => {
                        hasManualPhoneCountryRef.current = true;
                        setSelectedPhoneCountry(country);
                      }}
                      onUnsupportedCountrySelected={(country) => {
                        setUnsupportedPhoneCountry(country);
                      }}
                      suffix={
                        showOtpVerification ? (
                          <button
                            type="button"
                            onClick={handleChangePhone}
                            className="whitespace-nowrap text-sm font-semibold text-[#004AC6] hover:underline"
                          >
                            Change
                          </button>
                        ) : undefined
                      }
                    />
                  </div>
                  {showOtpVerification && (
                    <OtpVerificationCard
                      phoneCountry={selectedPhoneCountry}
                      countdownSeconds={otpCountdownSeconds}
                      onOtpSent={handleOtpSent}
                      onHashReceived={setPhoneOtpHash}
                    />
                  )}

                  <div className="w-full max-w-full sm:max-w-sm">
                    {showOtpVerification ? (
                      <VerifyOtpButton
                        onProceed={() => setKycFlowStep("form")}
                        hash={phoneOtpHash}
                        uid={uid}
                      />
                    ) : (
                      <SendOtpButton
                        onProceed={() => setKycFlowStep("otp")}
                        onOtpSent={handleOtpSent}
                        phoneCountry={selectedPhoneCountry}
                        onHashReceived={setPhoneOtpHash}
                      />
                    )}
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
          ) : null}
          <UnsupportedPhoneCountryDialog
            open={Boolean(unsupportedPhoneCountry)}
            country={unsupportedPhoneCountry}
            allowSkip={canOptionallyVerifyPhone}
            onSkip={handleSkipPhoneVerification}
            onClose={() => {
              setSelectedPhoneCountry(lastSupportedPhoneCountryRef.current);
              setUnsupportedPhoneCountry(null);
            }}
          />
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default EditKYC;
