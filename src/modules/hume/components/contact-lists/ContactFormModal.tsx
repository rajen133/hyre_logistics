import React, { useEffect, useMemo, useState } from "react";
import { Alert, Input, InputNumber, Modal, Select, Switch } from "antd";
import { MyButton } from "components";
import {
  HumeContact,
  HumeContactList,
  HumeContactListField,
  HumeContactValue,
  CountryType,
} from "interfaces";
import { CountryPhoneCodes, getCountryOptions } from "utils";
import { formatFieldTypeLabel } from "../../utils/contactList";

type Draft = Record<string, string | number | boolean | string[] | undefined>;
type PhoneCountryMap = Record<string, CountryType>;

interface Props {
  open: boolean;
  title: string;
  list: HumeContactList;
  contact?: HumeContact | null;
  onCancel: () => void;
  onSave: (payload: Partial<HumeContact>) => Promise<void>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9()\- \s]{6,20}$/;
const DEFAULT_PHONE_COUNTRY = CountryType.NEPAL;
const DEFAULT_LOCALE = "ne-NP";
const DEFAULT_TIMEZONE = "Asia/Kathmandu";

function formatCountryLabel(country: CountryType) {
  return country
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function getCountryCodeOptions() {
  return getCountryOptions().map((option) => {
    const country = option.value as CountryType;
    const code = CountryPhoneCodes[country];
    return {
      label: `${formatCountryLabel(country)} (${code})`,
      value: country,
    };
  });
}

function inferCountryFromPhone(value?: string): CountryType {
  const trimmed = String(value || "").trim();
  if (!trimmed) return DEFAULT_PHONE_COUNTRY;
  const countries = Object.values(CountryType).sort(
    (left, right) =>
      (CountryPhoneCodes[right]?.length || 0) - (CountryPhoneCodes[left]?.length || 0)
  );
  const matchedCountry = countries.find((country) =>
    trimmed.startsWith(CountryPhoneCodes[country] || "")
  );
  return matchedCountry || DEFAULT_PHONE_COUNTRY;
}

function stripPhoneCode(value: string, country: CountryType) {
  const code = CountryPhoneCodes[country] || CountryPhoneCodes[DEFAULT_PHONE_COUNTRY];
  const trimmed = String(value || "").trim();
  if (!trimmed) return "";
  return trimmed.startsWith(code) ? trimmed.slice(code.length).trimStart() : trimmed;
}

function buildPhoneValue(country: CountryType, value: string) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return "";
  const code = CountryPhoneCodes[country] || CountryPhoneCodes[DEFAULT_PHONE_COUNTRY];
  const stripped = stripPhoneCode(trimmed, country);
  return `${code}${stripped}`;
}

function toDraft(contact?: HumeContact | null): Draft {
  const values = contact?.values || {};
  const phoneCountry = inferCountryFromPhone(contact?.phone);
  const draft: Draft = {
    email: contact?.email || "",
    phone: stripPhoneCode(contact?.phone || "", phoneCountry),
    tags: contact?.tags || [],
  };
  Object.entries(values).forEach(([key, value]) => {
    draft[key] = Array.isArray(value) ? value.map(String) : (value as never);
  });
  return draft;
}

function parseValue(field: HumeContactListField, value: Draft[string]): HumeContactValue {
  if (field.type === "number") return typeof value === "number" ? value : Number(value || 0);
  if (field.type === "boolean") return Boolean(value);
  if (field.type === "date") return value ? new Date(String(value)) : "";
  if (field.type === "multi_option") return Array.isArray(value) ? value : [];
  return String(value ?? "");
}

function validateField(field: HumeContactListField, value: Draft[string]): string | null {
  if (field.required && (value === undefined || value === null || value === "")) {
    return `${field.label} is required`;
  }
  if (value === undefined || value === null || value === "") return null;
  switch (field.type) {
    case "email":
      return typeof value === "string" && EMAIL_REGEX.test(value)
        ? null
        : `${field.label} must be a valid email`;
    case "phone":
      return typeof value === "string" && PHONE_REGEX.test(value)
        ? null
        : `${field.label} must be a valid phone`;
    case "number":
      return Number.isNaN(Number(value)) ? `${field.label} must be a number` : null;
    case "boolean":
      return null;
    case "date":
      return Number.isNaN(new Date(String(value)).getTime())
        ? `${field.label} must be a valid date`
        : null;
    case "single_option":
      return !field.options?.includes(String(value)) ? `${field.label} has invalid option` : null;
    case "multi_option":
      return Array.isArray(value) &&
        value.every((entry) => typeof entry === "string" && field.options?.includes(entry))
        ? null
        : `${field.label} has invalid options`;
    default:
      if (field.maxLen && String(value).length > field.maxLen) {
        return `${field.label} exceeds max length`;
      }
      if (field.minLen && String(value).length < field.minLen) {
        return `${field.label} is too short`;
      }
      return null;
  }
}

function ContactFormModal({ open, title, list, contact, onCancel, onSave }: Props) {
  const [draft, setDraft] = useState<Draft>({});
  const [phoneCountries, setPhoneCountries] = useState<PhoneCountryMap>({});
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const countryCodeOptions = useMemo(() => getCountryCodeOptions(), []);

  useEffect(() => {
    if (open) {
      setDraft(toDraft(contact));
      const initialCountries: PhoneCountryMap = {};
      const fields = list.fields || [];
      const setPhoneCountry = (key: string, value?: string) => {
        initialCountries[key] = inferCountryFromPhone(value);
      };

      setPhoneCountry("phone", contact?.phone);
      fields.forEach((field) => {
        if (field.type !== "phone") return;
        setPhoneCountry(field.key, contact?.values?.[field.key] as string | undefined);
      });

      setPhoneCountries(initialCountries);
      setError(null);
    }
  }, [contact, list.fields, open]);

  const fields = useMemo(() => list.fields || [], [list.fields]);

  const setValue = (key: string, value: Draft[string]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const setPhoneCountry = (key: string, value: CountryType) => {
    setPhoneCountries((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    const errors = fields
      .map((field) => {
        if (field.type !== "phone") return validateField(field, draft[field.key]);
        const country = phoneCountries[field.key] || DEFAULT_PHONE_COUNTRY;
        return validateField(field, stripPhoneCode(String(draft[field.key] || ""), country));
      })
      .filter(Boolean);
    if (errors.length > 0) {
      setError(errors[0] || null);
      return;
    }
    try {
      setIsSaving(true);
      const values: Record<string, HumeContactValue> = {};
      fields.forEach((field) => {
        const value = draft[field.key];
        if (value !== undefined && value !== "") {
          if (field.type === "phone") {
            const country = phoneCountries[field.key] || DEFAULT_PHONE_COUNTRY;
            values[field.key] = buildPhoneValue(country, String(value));
            return;
          }
          values[field.key] = parseValue(field, value);
        }
      });
      const primaryEmailField = fields.find((field) => field.primaryEmail);
      const primaryPhoneField = fields.find((field) => field.primaryPhone);
      const nameField = fields.find((field) => field.key === "name");
      const contactName = nameField
        ? String(draft[nameField.key] || "").trim() || undefined
        : contact?.name?.trim() || undefined;
      const primaryPhoneCountry =
        phoneCountries[primaryPhoneField?.key || "phone"] || DEFAULT_PHONE_COUNTRY;
      await onSave({
        _id: contact?._id,
        contactListId: list._id,
        name: contactName,
        email: primaryEmailField
          ? String(draft[primaryEmailField.key] || "")
          : String(draft.email || ""),
        phone: primaryPhoneField
          ? buildPhoneValue(
              phoneCountries[primaryPhoneField.key] || DEFAULT_PHONE_COUNTRY,
              String(draft[primaryPhoneField.key] || "")
            )
          : buildPhoneValue(primaryPhoneCountry, String(draft.phone || "")),
        locale: DEFAULT_LOCALE,
        timezone: DEFAULT_TIMEZONE,
        status: "active",
        tags: Array.isArray(draft.tags) ? draft.tags.map(String).filter(Boolean) : [],
        values,
      });
      onCancel();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save contact");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      footer={null}
      title={title}
      width={720}
      centered
      destroyOnClose
    >
      <div className="contact-form-modal flex flex-col gap-4">
        <style>{`
          .contact-form-modal .ant-input,
          .contact-form-modal .ant-input-number,
          .contact-form-modal .ant-select-selector,
          .contact-form-modal .ant-input-affix-wrapper {
            border-color: rgb(229 231 235) !important;
            box-shadow: none !important;
          }

          .contact-form-modal .ant-input:hover,
          .contact-form-modal .ant-input-number:hover,
          .contact-form-modal .ant-input-affix-wrapper:hover,
          .contact-form-modal .ant-select:not(.ant-select-disabled):hover .ant-select-selector {
            border-color: rgb(209 213 219) !important;
            box-shadow: none !important;
          }

          .contact-form-modal .ant-input:focus,
          .contact-form-modal .ant-input-focused,
          .contact-form-modal .ant-input-affix-wrapper-focused,
          .contact-form-modal .ant-input-number-focused,
          .contact-form-modal .ant-select-focused .ant-select-selector,
          .contact-form-modal .ant-select-selector:focus,
          .contact-form-modal .ant-select-selector:focus-within {
            border-color: rgb(209 213 219) !important;
            box-shadow: none !important;
          }

          .contact-form-modal .ant-input-group-addon {
            border-color: rgb(229 231 235) !important;
            background: rgb(249 250 251) !important;
          }
        `}</style>
        {error && <Alert type="error" message={error} showIcon />}
        <div className="grid gap-3 max-h-[65vh] overflow-y-auto pr-1">
          {fields.map((field) => {
            const value = draft[field.key];
            const phoneCountry = phoneCountries[field.key] || DEFAULT_PHONE_COUNTRY;
            return (
              <div
                key={field.key}
                className="border-t border-gray-100 pt-3 first:border-t-0 first:pt-0"
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="font-medium">{field.label}</div>
                  <div className="text-xs text-gray-500">
                    {formatFieldTypeLabel(field.type)}
                    {field.primaryEmail ? " · primary email" : ""}
                    {field.primaryPhone ? " · primary phone" : ""}
                  </div>
                </div>
                {field.type === "boolean" ? (
                  <Switch checked={Boolean(value)} onChange={(next) => setValue(field.key, next)} />
                ) : field.type === "number" ? (
                  <InputNumber
                    className="w-full"
                    value={typeof value === "number" ? value : Number(value || 0)}
                    onChange={(next) => setValue(field.key, Number(next ?? 0))}
                  />
                ) : field.type === "single_option" ? (
                  <Select
                    className="w-full"
                    value={String(value || undefined)}
                    onChange={(next) => setValue(field.key, next)}
                    options={(field.options || []).map((option) => ({
                      label: option,
                      value: option,
                    }))}
                  />
                ) : field.type === "multi_option" ? (
                  <Select
                    className="w-full"
                    mode="multiple"
                    value={Array.isArray(value) ? value : []}
                    onChange={(next) => setValue(field.key, next)}
                    options={(field.options || []).map((option) => ({
                      label: option,
                      value: option,
                    }))}
                  />
                ) : field.type === "phone" ? (
                  <Input
                    value={String(value || "")}
                    onChange={(event) => setValue(field.key, event.target.value)}
                    placeholder={field.label}
                    addonBefore={
                      <Select
                        value={phoneCountry}
                        onChange={(next) => setPhoneCountry(field.key, next)}
                        options={countryCodeOptions}
                        className="min-w-[170px]"
                        showSearch
                        optionFilterProp="label"
                      />
                    }
                  />
                ) : (
                  <Input
                    value={String(value || "")}
                    onChange={(event) => setValue(field.key, event.target.value)}
                    placeholder={field.label}
                  />
                )}
              </div>
            );
          })}
        </div>
        <div className="flex justify-end gap-3">
          <MyButton name="Cancel" variant="outlined" onClick={onCancel} />
          <MyButton name="Save" onClick={() => void handleSave()} loading={isSaving} />
        </div>
      </div>
    </Modal>
  );
}

export default ContactFormModal;
