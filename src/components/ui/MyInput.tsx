import React from "react";
import { Input, DatePicker, Select, Radio, Checkbox, Switch } from "antd";
import { useField, useFormikContext } from "formik";
import { IInput } from "./ui.interface";
import moment from "moment";
import dayjs from "dayjs";
import { useScreenSize } from "hooks";
import { CountryType, LoadWalletServiceProvider } from "interfaces";
import { CountryPhoneCodes } from "utils";
import NepaliDatePicker from "@sbmdkl/nepali-datepicker-reactjs";
import "@sbmdkl/nepali-datepicker-reactjs/dist/index.css";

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

const formatFormikDateValue = (value?: string) => {
  if (!value) return "";
  return dayjs(value).format("YYYY-MM-DDTHH:mm");
};

const formatNepaliDateValue = (value?: string) => {
  if (!value) return "";
  return dayjs(value).format("YYYY-MM-DD");
};

const getDefaultDobPickerDate = () => {
  const today = dayjs();
  const year2010SameMonth = today.year(2010).date(1);
  const safeDay = Math.min(today.date(), year2010SameMonth.daysInMonth());

  return year2010SameMonth.date(safeDay);
};

const BS_DOB_MAX_DATE = "2067-01-17";

const normalizePhoneInputValue = (value?: string, country: CountryType = CountryType.NEPAL) => {
  if (!value) return "";

  const countryCode = CountryPhoneCodes[country];
  const compactValue = value.replace(/\s+/g, "");
  const countryCodeDigits = countryCode.replace(/\D/g, "");

  if (compactValue.startsWith(countryCode)) {
    return compactValue.slice(countryCode.length);
  }

  if (compactValue.startsWith(`+${countryCodeDigits}`)) {
    return compactValue.slice(countryCodeDigits.length + 1);
  }

  if (compactValue.startsWith(countryCodeDigits)) {
    return compactValue.slice(countryCodeDigits.length);
  }

  return compactValue.startsWith("+") ? compactValue.slice(1) : compactValue;
};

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
          const selectedDate = field?.value ? dayjs(field.value) : null;
          const canSeedDefaultDate =
            Boolean(selectedDate?.isValid?.()) &&
            (selectedDate?.year?.() ?? 0) >= 2000 &&
            (selectedDate?.year?.() ?? 0) <= 2099;
          const defaultDate = canSeedDefaultDate
            ? formatNepaliDateValue(field?.value)
            : BS_DOB_MAX_DATE;
          const minDate = formatNepaliDateValue(props?.minDate);
          const maxDate = BS_DOB_MAX_DATE;

          return (
            <NepaliDatePicker
              className="w-full"
              style={{ width: "100%" }}
              dateFormat="YYYY-MM-DD"
              language="en"
              theme="default"
              placeholder={props?.placeholder}
              defaultDate={defaultDate}
              hideDefaultValue={!canSeedDefaultDate}
              minDate={minDate}
              maxDate={maxDate}
              onChange={({ adDate }) => {
                handleChange(adDate ? formatFormikDateValue(adDate) : "");
              }}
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
            value={field?.value ? dayjs(field.value) : null}
            defaultPickerValue={!field?.value ? getDefaultDobPickerDate() : undefined}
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
        const displayPhoneValue = normalizePhoneInputValue(field?.value, phoneCountry);

        return (
          <Input
            {...field}
            value={displayPhoneValue}
            inputMode="tel"
            disabled={props?.disabled}
            variant={variant}
            addonBefore={CountryPhoneCodes[phoneCountry]}
            suffix={props?.suffix}
            autoFocus={props?.autoFocus}
            status={inputStatus}
            placeholder={props?.placeholder}
            size={inputSize}
            className={` bg-transparent w-full`}
            onKeyDown={(e) => {
              if (e.ctrlKey || e.metaKey) return;
              if (ALLOWED_KEYS.includes(e.key)) return;
              if (/^[0-9]$/.test(e.key)) return;
              if (
                e.key === "+" &&
                (e.target as HTMLInputElement).selectionStart === 0 &&
                !(e.target as HTMLInputElement).value.startsWith("+")
              )
                return;
              e.preventDefault();
            }}
            onChange={(e) => {
              const countryCode = CountryPhoneCodes[phoneCountry];
              const countryCodeDigits = countryCode.replace(/\D/g, "");
              let cleaned = e.target.value.replace(/[^0-9+]/g, "");
              cleaned = cleaned.replace(/\+/g, "");

              if (cleaned.startsWith(countryCodeDigits)) {
                cleaned = cleaned.slice(countryCodeDigits.length);
              }

              if (cleaned.length > 15) return;
              handleChange(cleaned);
            }}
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
        {isError && <span className="text-red-500 text-[0.8rem]">{meta.error}</span>}
      </div>
    </div>
  );
}

export default MyInput;
