import React from "react";
import { Input, DatePicker, Select, Radio, Checkbox, Switch } from "antd";
import { CalendarOutlined, CloseCircleFilled } from "@ant-design/icons";
import { useField, useFormikContext } from "formik";
import { IInput } from "./ui.interface";
import moment from "moment";
import dayjs from "dayjs";
import { useScreenSize } from "hooks";
import { CountryType, LoadWalletServiceProvider } from "interfaces";
import { CountryPhoneCodes, stripPhoneCountryCode } from "utils";
import NepaliDatePicker from "@sbmdkl/nepali-datepicker-reactjs";
import "@sbmdkl/nepali-datepicker-reactjs/dist/index.css";

const NepaliDatePickerAny = NepaliDatePicker as any;

const ALLOWED_KEYS = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
const MAX_NUMBER_VALUE = 1000000;

const normalizeDecimalInput = (raw: string, maxDecimals = 2) => {
  let value = raw.replace(/[^0-9.]/g, "");
  const firstDotIndex = value.indexOf(".");
  if (firstDotIndex !== -1) {
    const beforeDot = value.slice(0, firstDotIndex + 1);
    const afterDot = value
      .slice(firstDotIndex + 1)
      .replace(/\./g, "")
      .slice(0, maxDecimals);
    value = `${beforeDot}${afterDot}`;
  }
  return value;
};

const normalizeSelectValue = (value: any) => {
  if (value === undefined || value === "") {
    return null;
  }
  return value;
};

// Parse a date string safely in local time (avoids UTC-shift on date-only strings)
const parseDateLocal = (value: string) => {
  // If already has time component, parse normally
  if (value.includes("T") || value.includes(" ")) return dayjs(value);
  // Date-only "YYYY-MM-DD" — parse as local to avoid UTC midnight shift
  const [y, m, d] = value.split("-").map(Number);
  return dayjs(new Date(y, m - 1, d));
};

const formatFormikDateValue = (value?: string) => {
  if (!value) return "";
  return parseDateLocal(value).format("YYYY-MM-DDTHH:mm");
};

const formatNepaliDateValue = (value?: string) => {
  if (!value) return "";
  return parseDateLocal(value).format("YYYY-MM-DD");
};

const getDefaultPickerDate = () => {
  return dayjs();
};

// Minimal AD→BS conversion (mirrors the library's internal bsToAd in reverse)
const BS_DATA: Record<number, number[]> = {
  2000: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2001: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2002: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2003: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2004: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2005: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2006: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2007: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2008: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  2009: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2010: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2011: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2012: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2013: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2014: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2015: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2016: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2017: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2018: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2019: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2020: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2021: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2022: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2023: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2024: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2025: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2026: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2027: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2028: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2029: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  2030: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2031: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2032: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2033: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2034: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2035: [30, 32, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  2036: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2037: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2038: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2039: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2040: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2041: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2042: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2043: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2044: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2045: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2046: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2047: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2048: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2049: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2050: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2051: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2052: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2053: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2054: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2055: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2056: [31, 31, 32, 31, 32, 30, 30, 29, 30, 29, 30, 30],
  2057: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2058: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2059: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2060: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2061: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2062: [30, 32, 31, 32, 31, 31, 29, 30, 29, 30, 29, 31],
  2063: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2064: [31, 31, 32, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2065: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2066: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 29, 31],
  2067: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
};

export function adToBsDate(adDateStr: string): string | null {
  try {
    // Parse as local time to avoid UTC-shift
    const parsed = parseDateLocal(adDateStr);
    if (!parsed.isValid()) return null;
    const ad = Date.UTC(parsed.year(), parsed.month(), parsed.date());
    // Days from BS epoch start: 1943-04-14 AD = 2000-01-01 BS
    const epoch = Date.UTC(1943, 3, 14);
    const diffDays = Math.floor((ad - epoch) / 86400000);
    if (diffDays < 0) return null;
    let remaining = diffDays;
    for (const bsYear of Object.keys(BS_DATA).map(Number)) {
      const months = BS_DATA[bsYear];
      for (let m = 0; m < 12; m++) {
        if (remaining < months[m]) {
          const y = bsYear.toString();
          const mo = String(m + 1).padStart(2, "0");
          const d = String(remaining + 1).padStart(2, "0");
          return `${y}-${mo}-${d}`;
        }
        remaining -= months[m];
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function bsToAdDate(bsDateStr: string): string | null {
  try {
    const [yearStr, monthStr, dayStr] = bsDateStr.split("-");
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);

    if (!year || !month || !day || !BS_DATA[year]) return null;

    let daysDiff = 0;
    for (let i = 2000; i <= year; i++) {
      if (i === year) {
        for (let j = 1; j < month; j++) {
          daysDiff += BS_DATA[i][j - 1];
        }
        daysDiff += day - 1;
      } else {
        for (let j = 0; j < 12; j++) {
          daysDiff += BS_DATA[i][j];
        }
      }
    }

    const result = new Date("1943-04-14T00:00:00.000Z");
    result.setUTCDate(result.getUTCDate() + daysDiff);

    const yearOut = result.getUTCFullYear();
    const monthOut = String(result.getUTCMonth() + 1).padStart(2, "0");
    const dayOut = String(result.getUTCDate()).padStart(2, "0");
    return `${yearOut}-${monthOut}-${dayOut}`;
  } catch {
    return null;
  }
}

const normalizePhoneInputValue = (value?: string, country: CountryType = CountryType.NEPAL) => {
  return stripPhoneCountryCode(value || "", country);
};

const getPhoneDigits = (value: string) => value.replace(/\D/g, "");

const getPhoneMaxDigits = (country: CountryType) => (country === CountryType.NEPAL ? 10 : 15);

const isValidNepalPhonePrefix = (digits: string) => {
  if (!digits) return true;
  if (digits.length === 1) return digits === "9";
  return digits.startsWith("97") || digits.startsWith("98");
};

const hasSelectedCountryInternationalPrefix = (
  value: string,
  country: CountryType = CountryType.NEPAL
) => {
  const countryDigits = getPhoneDigits(CountryPhoneCodes[country] || "");
  if (!countryDigits) return false;

  return value.startsWith(`+${countryDigits}`) || value.startsWith(`00${countryDigits}`);
};

const normalizePhoneFieldValue = (
  value: string | undefined,
  country: CountryType = CountryType.NEPAL
) => {
  const normalized = String(value || "")
    .trim()
    .replace(/\s+/g, "")
    .replace(/-/g, "");

  if (!normalized) return "";

  const countryDigits = getPhoneDigits(CountryPhoneCodes[country] || "");
  if (countryDigits && normalized.startsWith(`00${countryDigits}`)) {
    return normalized.slice(countryDigits.length + 2).replace(/\D/g, "");
  }

  return normalizePhoneInputValue(normalized, country).replace(/\D/g, "");
};

export const sanitizePhoneInputChange = ({
  rawValue,
  country = CountryType.NEPAL,
  allowPhoneCountryPrefix = true,
}: {
  rawValue: string;
  country?: CountryType;
  allowPhoneCountryPrefix?: boolean;
}) => {
  let cleaned = rawValue.replace(allowPhoneCountryPrefix ? /[^0-9+]/g : /[^0-9]/g, "");
  if (allowPhoneCountryPrefix && cleaned.includes("+")) {
    cleaned = `+${cleaned.replace(/\+/g, "")}`;
  }

  const rawDigits = cleaned.replace(/\D/g, "");
  const normalizedValue = normalizePhoneFieldValue(cleaned, country);
  const maxDigits = getPhoneMaxDigits(country);

  if (country === CountryType.NEPAL) {
    const isInternationalNepalNumber = hasSelectedCountryInternationalPrefix(cleaned, country);
    if (!isInternationalNepalNumber && !isValidNepalPhonePrefix(normalizedValue)) {
      return null;
    }
    if (rawDigits.length > maxDigits && !isInternationalNepalNumber) {
      return null;
    }
  }

  if (normalizedValue.length > maxDigits) return null;

  return normalizedValue;
};

type PhoneInputFieldProps = {
  field: ReturnType<typeof useField>[0];
  inputStatus?: "error" | "warning";
  inputSize: "small" | "middle" | "large";
  variant: "borderless" | "outlined" | "filled" | "underlined";
  phoneCountry: CountryType;
  phoneCountryOptions: CountryType[];
  hasPhoneCountryPicker: boolean;
  suffix?: React.ReactNode;
  autoFocus?: boolean;
  disabled?: boolean;
  placeholder?: string;
  handleChange: (value: any) => void;
  allowPhoneCountryPrefix?: boolean;
  onPhoneCountryChange?: (country: CountryType) => void;
};

function PhoneInputField({
  field,
  inputStatus,
  inputSize,
  variant,
  phoneCountry,
  phoneCountryOptions,
  hasPhoneCountryPicker,
  suffix,
  autoFocus,
  disabled,
  placeholder,
  handleChange,
  allowPhoneCountryPrefix,
  onPhoneCountryChange,
}: PhoneInputFieldProps) {
  const [phoneDraft, setPhoneDraft] = React.useState(() =>
    normalizePhoneInputValue(String(field?.value ?? ""), phoneCountry)
  );
  const skipSyncRef = React.useRef(false);

  React.useEffect(() => {
    if (skipSyncRef.current) {
      skipSyncRef.current = false;
      return;
    }

    setPhoneDraft(normalizePhoneInputValue(String(field?.value ?? ""), phoneCountry));
  }, [field?.value, phoneCountry]);

  const countrySelectOptions = hasPhoneCountryPicker
    ? phoneCountryOptions
        .map((country) => ({
          label: `${country.replace(/_/g, " ")} (${CountryPhoneCodes[country]})`,
          value: country,
        }))
        .sort((left, right) => String(left.label).localeCompare(String(right.label)))
    : [];

  return (
    <Input
      {...field}
      value={phoneDraft}
      inputMode="tel"
      disabled={disabled}
      variant={variant}
      addonBefore={
        hasPhoneCountryPicker ? (
          <Select
            disabled={disabled}
            value={phoneCountry}
            variant="borderless"
            showSearch
            optionFilterProp="label"
            options={countrySelectOptions}
            labelRender={({ value }) => CountryPhoneCodes[value as CountryType]}
            style={{ minWidth: 82 }}
            popupMatchSelectWidth={false}
            onChange={(country) => {
              onPhoneCountryChange?.(country as CountryType);
            }}
          />
        ) : (
          CountryPhoneCodes[phoneCountry]
        )
      }
      suffix={suffix}
      autoFocus={autoFocus}
      status={inputStatus}
      placeholder={placeholder}
      size={inputSize}
      className={` bg-transparent w-full`}
      onKeyDown={(e) => {
        if (e.ctrlKey || e.metaKey) return;
        if (ALLOWED_KEYS.includes(e.key)) return;
        if (/^[0-9]$/.test(e.key)) return;
        if (e.key === "+" && allowPhoneCountryPrefix === false) {
          e.preventDefault();
          return;
        }
        if (
          e.key === "+" &&
          (e.target as HTMLInputElement).selectionStart === 0 &&
          !(e.target as HTMLInputElement).value.startsWith("+")
        )
          return;
        e.preventDefault();
      }}
      onChange={(e) => {
        const normalizedValue = sanitizePhoneInputChange({
          rawValue: e.target.value,
          country: phoneCountry,
          allowPhoneCountryPrefix: allowPhoneCountryPrefix !== false,
        });
        if (normalizedValue === null) return;

        skipSyncRef.current = true;
        setPhoneDraft(normalizedValue);
        handleChange(normalizedValue);
      }}
    />
  );
}

type MyInputWithBSProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  allowClear?: boolean;
  status?: "error" | "warning";
  size?: "small" | "middle" | "large";
  variant?: "borderless" | "outlined" | "filled" | "underlined";
  minDate?: string;
  maxDate?: string;
  defaultDate: string;
};

function MyInputWithBS({
  onChange,
  value,
  placeholder,
  allowClear = true,
  status,
  size,
  variant,
  minDate,
  maxDate,
  defaultDate,
}: MyInputWithBSProps) {
  const [isCalendarVisible, setIsCalendarVisible] = React.useState(false);
  const bsCalendarRef = React.useRef<any>(null);
  const bsPickerMountedRef = React.useRef(false);

  React.useEffect(() => {
    bsPickerMountedRef.current = false;
  }, [defaultDate]);

  const handleInputClick = () => {
    if (!isCalendarVisible) {
      openCalendar();
    }
  };

  const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onChange("");
    setIsCalendarVisible(false);
  };

  const handleDateChange = (bsDate?: string) => {
    if (bsDate) {
      onChange(bsDate);
    }
    setIsCalendarVisible(false);
  };

  const openCalendar = () => {
    bsPickerMountedRef.current = false;
    setIsCalendarVisible(true);
    window.requestAnimationFrame(() => {
      bsCalendarRef.current?.setState?.({ showCalendar: true });
    });
  };

  return (
    <div className="nepali-date-picker-wrapper group relative">
      <Input
        value={value}
        allowClear={false}
        status={status}
        size={size}
        variant={variant}
        className="bg-transparent"
        placeholder={placeholder ?? "YYYY-MM-DD"}
        inputMode="numeric"
        onClick={handleInputClick}
        suffix={
          <span className="flex items-center gap-1">
            {allowClear && value && (
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleClear}
                className="flex items-center text-[#00000040] opacity-0 transition-all duration-200 group-hover:opacity-100 hover:text-[#00000073]"
                aria-label="Clear date"
              >
                <CloseCircleFilled className="!w-3.5 !h-3.5" />
              </button>
            )}
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={(e) => {
                e.stopPropagation();
                openCalendar();
              }}
              className="text-[#64748B] transition hover:text-[#334155]"
              aria-label="Open BS calendar"
            >
              <CalendarOutlined />
            </button>
          </span>
        }
        onKeyDown={(e) => {
          const allowedKeys = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
          if (e.ctrlKey || e.metaKey) return;
          if (allowedKeys.includes(e.key)) return;
          if (/^[0-9]$/.test(e.key) || e.key === "-") return;
          e.preventDefault();
        }}
        onChange={(e) => {
          const nextValue = e.target.value.replace(/[^0-9-]/g, "").slice(0, 10);
          onChange(nextValue);
          if (isCalendarVisible) {
            setIsCalendarVisible(false);
          }
        }}
      />

      {isCalendarVisible && (
        <NepaliDatePickerAny
          ref={bsCalendarRef}
          key={defaultDate}
          className="w-full absolute inset-0 opacity-0 pointer-events-none"
          style={{ width: "100%" }}
          dateFormat="YYYY-MM-DD"
          language="en"
          theme="default"
          placeholder={placeholder ?? "YYYY-MM-DD"}
          defaultDate={defaultDate}
          hideDefaultValue={!Boolean(value)}
          minDate={minDate}
          maxDate={maxDate}
          onChange={({ bsDate }: { bsDate?: string }) => {
            if (Boolean(value) && !bsPickerMountedRef.current) {
              bsPickerMountedRef.current = true;
              return;
            }
            bsPickerMountedRef.current = true;
            handleDateChange(bsDate || "");
          }}
        />
      )}
    </div>
  );
}

function MyInput({
  isRequired,
  label,
  inputType,
  onChange,
  allowHalfStepOnly,
  allowClear = true,
  hideErrorState,
  ...props
}: IInput) {
  const [field, meta, helpers] = useField(props);
  const isError = !hideErrorState && meta.touched && typeof meta?.error === "string";
  const isIntermediateNumberInput =
    inputType === "number" &&
    typeof field?.value === "string" &&
    field.value.trim() !== "" &&
    Number.isNaN(Number(field.value));
  const shouldHideErrorMessage = isIntermediateNumberInput;
  const inputStatus = isError ? "error" : props?.customStatus;
  const { values } = useFormikContext<{
    serviceProvider: LoadWalletServiceProvider;
  }>();

  const hasMultipleValues = !!props?.multiple || Array.isArray(field?.value);
  const shouldShowLabel = label && inputType !== "checkbox";
  const inputSize = props.inputSize ? props?.inputSize : "large";
  const variant = props.variant ? props?.variant : "outlined";
  const { isSmScreen } = useScreenSize();
  const calendarType = props?.calendarType ?? "AD";

  const handleChange = (value: any) => {
    helpers.setTouched(true);
    helpers.setValue(value);
    typeof onChange == "function" && onChange(value);
  };
  const validateValue = (val: number | null) => {
    if (val === null) return true;
    return val % 1 === 0 || val % 1 === 0.5;
  };
  const displayLabel =
    inputType === "number" && props?.addonAfter ? `${label} (${props.addonAfter})` : label;

  const getMaxAmount = (provider: LoadWalletServiceProvider): number => {
    switch (provider) {
      case LoadWalletServiceProvider.ESEWA:
        return 25000;

      case LoadWalletServiceProvider.KHALTI:
        return 25000;

      default:
        return 0;
    }
  };

  const InputComponent = () => {
    switch (inputType) {
      case "date":
        if (calendarType === "BS") {
          const bsValue = typeof field?.value === "string" ? field.value : "";
          const currentBsDate = adToBsDate(dayjs().format("YYYY-MM-DD")) || "";
          const maxAdDate = props?.maxDate ? dayjs(props.maxDate).format("YYYY-MM-DD") : "";
          const bsMaxDate = maxAdDate ? adToBsDate(maxAdDate) : currentBsDate;
          const defaultDate = bsValue && bsToAdDate(bsValue) ? bsValue : bsMaxDate || currentBsDate;
          const minDate = formatNepaliDateValue(props?.minDate);
          const maxDate = bsMaxDate ?? currentBsDate;

          return (
            <MyInputWithBS
              value={bsValue}
              onChange={handleChange}
              placeholder={props?.placeholder}
              allowClear={allowClear}
              status={inputStatus}
              size={inputSize}
              variant={variant}
              minDate={minDate}
              maxDate={maxDate}
              defaultDate={defaultDate}
            />
          );
        }

        return (
          <DatePicker
            disabledDate={(current) => {
              const minDate = props?.minDate;
              const maxDate = props?.maxDate;
              if (minDate && current?.toDate() < moment(minDate).toDate()) {
                return true;
              }
              return maxDate && current?.toDate() > moment(maxDate).toDate();
            }}
            status={isError ? "error" : undefined}
            size={inputSize}
            variant={variant}
            className={"bg-transparent"}
            placeholder={props?.placeholder ?? "YYYY-MM-DD"}
            value={field?.value ? dayjs(field.value) : null}
            defaultPickerValue={
              !field?.value ? props?.defaultPickerValue ?? getDefaultPickerDate() : undefined
            }
            showTime={props?.showTime}
            format={typeof props?.showTime === "object" ? "YYYY-MM-DD HH:mm" : undefined}
            onChange={(date, dateString) => {
              if (!date) {
                handleChange("");
                return;
              }
              if (typeof dateString === "string" && dateString) {
                handleChange(formatFormikDateValue(dateString));
                return;
              }
              handleChange(formatFormikDateValue(dayjs(date).format("YYYY-MM-DDTHH:mm")));
            }}
          />
        );
      case "password":
        return (
          <Input.Password
            {...field}
            {...props}
            status={inputStatus}
            size={inputSize}
            variant={variant}
            className={"bg-transparent"}
            onChange={(e) => handleChange(e.target.value)}
          />
        );
      case "number": {
        const isIntegerOnly = !!props?.integerOnly;
        const effectiveMax = props?.max ?? MAX_NUMBER_VALUE;
        return (
          <Input
            {...field}
            step={isIntegerOnly ? 1 : allowHalfStepOnly ? 0.5 : 0.01}
            inputMode={props?.inputMode ?? (isIntegerOnly ? "numeric" : "decimal")}
            disabled={props?.disabled}
            variant={variant}
            autoFocus={props?.autoFocus}
            status={inputStatus}
            placeholder={props?.placeholder}
            size={inputSize}
            className={` bg-transparent w-full`}
            suffix={props?.suffix}
            onKeyDown={(e) => {
              const value = String(field.value || "");

              if (e.ctrlKey || e.metaKey) return;
              if (ALLOWED_KEYS.includes(e.key)) return;

              if (e.key === ".") {
                if (isIntegerOnly) {
                  e.preventDefault();
                  return;
                }
                if (value.includes(".")) e.preventDefault();
                return;
              }

              if (e.key >= "0" && e.key <= "9") return;

              e.preventDefault();
            }}
            onChange={(e) => {
              const value = isIntegerOnly
                ? e.target.value.replace(/\D/g, "")
                : normalizeDecimalInput(e.target.value, 2);
              if (value === "") {
                handleChange("");
                return;
              }
              if (!isIntegerOnly && value.endsWith(".")) {
                handleChange(value);
                return;
              }
              const numericValue = Number(value);
              if (Number.isNaN(numericValue)) return;
              if (numericValue > Number(effectiveMax)) return; // block if exceeds max

              handleChange(numericValue);
            }}
          />
        );
      }
      case "search":
        return (
          <Input.Search
            {...field}
            {...props}
            className={"bg-transparent"}
            status={inputStatus}
            size={inputSize}
            onChange={(e) => handleChange(e.target.value)}
          />
        );
      case "text-area":
        return (
          <Input.TextArea
            {...field}
            className={props?.className || "bg-transparent"}
            disabled={props?.disabled}
            status={inputStatus}
            size={inputSize}
            autoSize={
              props?.autoSize || (props?.showCount ? { minRows: 2, maxRows: 4 } : undefined)
            }
            variant={variant}
            placeholder={props?.placeholder}
            maxLength={props?.maxLength || 1000}
            style={{
              resize: "none",
              ...(props?.style || {}),
            }}
            showCount={
              props?.showCount
                ? {
                    formatter: ({ count, maxLength }) => (
                      <span className="text-[11px] text-[#98a2b3]">
                        {count || 0}/{maxLength || 0}
                      </span>
                    ),
                  }
                : false
            }
            onChange={(e) => handleChange(e.target.value)}
          />
        );
      case "otp":
        return (
          <Input.OTP
            inputMode="numeric"
            autoFocus={props?.autoFocus}
            length={props?.otpLength}
            status={isError ? "error" : undefined}
            size={inputSize}
            variant="outlined"
            formatter={(val) => val.replace(/\D/g, "")}
            onKeyDown={(e) => {
              const allowedKeys = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];

              if (e.ctrlKey || e.metaKey) return; // allow paste/copy/select-all
              if (!/^[0-9]$/.test(e.key) && !allowedKeys.includes(e.key)) {
                e.preventDefault(); // key stroke blocked
              }
            }}
            onChange={(val) => {
              const numericValue = val.replace(/\D/g, "");
              const trimmedValue = numericValue.slice(0, props?.otpLength);
              handleChange(trimmedValue);
            }}
            style={{ borderRadius: "12px" }}
            className="flex justify-between gap-2" // wrapper layout
          />
        );
      case "select":
        return (
          <Select
            disabled={props?.disabled}
            showSearch={!isSmScreen}
            autoFocus={props?.autoFocus}
            status={inputStatus}
            value={hasMultipleValues ? field?.value || [] : normalizeSelectValue(field?.value)}
            variant={variant}
            mode={hasMultipleValues ? "multiple" : undefined}
            options={props?.options}
            className={"bg-transparent"}
            optionFilterProp="label"
            optionLabelProp={props?.optionLabelProp}
            allowClear={allowClear}
            filterOption={(input, option) => {
              const label =
                typeof option?.label === "string"
                  ? option.label
                  : typeof option?.title === "string"
                    ? option.title
                    : typeof option?.value === "string"
                      ? option.value
                      : "";
              return label.toLowerCase().includes(input.toLowerCase());
            }}
            onChange={(value) => {
              handleChange(hasMultipleValues ? value || [] : normalizeSelectValue(value));
            }}
            notFoundContent={<span>No options</span>}
            placeholder={props?.placeholder}
            size={inputSize}
          />
        );
      case "radio":
        return (
          <Radio.Group
            disabled={props?.disabled}
            value={field?.value}
            onChange={(e) => {
              e?.stopPropagation();
              handleChange(e?.target?.value);
            }}
            className={"bg-transparent"}
            options={props?.radioOptions}
          />
        );
      case "checkbox-group":
        return (
          <Checkbox.Group
            value={field?.value}
            onChange={(e) => {
              handleChange(e);
            }}
            className={"bg-transparent"}
            options={props?.radioOptions}
          />
        );
      case "checkbox":
        return (
          <Checkbox
            disabled={props?.disabled}
            checked={props.checked !== undefined ? props.checked : field?.value}
            onChange={(e) => {
              if (onChange) {
                onChange(e.target.checked);
              } else {
                handleChange(e.target.checked);
              }
            }}
          >
            {label}
          </Checkbox>
        );
      case "switch":
        return (
          <Switch
            className={props?.className || "bg-gray-100"}
            style={{ width: "fit-content", ...(props?.style || {}) }}
            checked={!!field?.value}
            onChange={(checked) => {
              handleChange(checked);
            }}
            size={inputSize === "small" ? "small" : "default"}
          />
        );
      case "phone":
        const phoneCountry = props?.phoneCountry || CountryType.NEPAL;
        const phoneCountryOptions = props?.phoneCountryOptions || [];
        const hasPhoneCountryPicker = phoneCountryOptions.length > 0;
        return (
          <PhoneInputField
            field={field}
            inputStatus={inputStatus}
            inputSize={inputSize}
            variant={variant}
            phoneCountry={phoneCountry}
            phoneCountryOptions={phoneCountryOptions}
            hasPhoneCountryPicker={hasPhoneCountryPicker}
            suffix={props?.suffix}
            autoFocus={props?.autoFocus}
            disabled={props?.disabled}
            placeholder={props?.placeholder}
            handleChange={handleChange}
            allowPhoneCountryPrefix={props?.allowPhoneCountryPrefix}
            onPhoneCountryChange={props?.onPhoneCountryChange}
          />
        );

      default:
        return (
          <Input
            {...field}
            {...props}
            className={` ${
              inputSize == "small" ? " h-[27px] text-sm" : inputSize == "middle" ? "h-[32px]" : ""
            } rounded-md border-[#D8D8D9] bg-transparent hover:border-blue-500`}
            status={inputStatus}
            size={inputSize}
            variant={variant}
            maxLength={props?.maxLength || 200}
            onChange={(e) => handleChange(e.target.value)}
          />
        );
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {shouldShowLabel && (
        <label className="text-sm">
          {displayLabel} {isRequired && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="flex flex-col gap-1">
        {InputComponent()}
        {isError && !shouldHideErrorMessage && (
          <span className="text-red-500 text-[0.8rem]">{meta.error}</span>
        )}
      </div>
    </div>
  );
}

export default MyInput;
