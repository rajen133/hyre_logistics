import moment from "moment";
import { COURIER_RATE_EXPIRING_SOON_WINDOW_DAYS, DEFAULT_TIMEZONE } from "constant";
import { IVendor } from "interfaces";

export type CourierRateValidityKey = "all" | "expiring_soon" | "invalid";

export type CourierRateValidityState = {
  key: Exclude<CourierRateValidityKey, "all"> | null;
  label: string | null;
  tooltip: string | null;
};

export const getSupportedTimezones = () => {
  const intlWithSupportedValues = Intl as typeof Intl & {
    supportedValuesOf?: (key: "timeZone") => string[];
  };
  const list =
    typeof Intl !== "undefined" && intlWithSupportedValues.supportedValuesOf
      ? intlWithSupportedValues.supportedValuesOf("timeZone")
      : [DEFAULT_TIMEZONE, "UTC"];

  return Array.from(new Set([DEFAULT_TIMEZONE, ...list])).filter(Boolean);
};

export const formatCourierRateValidityDateTime = (
  validUntil?: string | null,
  timezone?: string | null,
  fallback = "No expiry"
) => {
  if (!validUntil) return fallback;
  const safeTimezone = timezone || DEFAULT_TIMEZONE;
  const date = new Date(validUntil);
  if (Number.isNaN(date.getTime())) return fallback;

  return new Intl.DateTimeFormat("en-CA", {
    timeZone: safeTimezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
};

export const sortVendorsByName = (vendors: IVendor[] = []) => {
  return [...vendors].sort((a, b) => {
    const aName = (a?.legalName || a?.name || "").toString();
    const bName = (b?.legalName || b?.name || "").toString();
    return aName.localeCompare(bName, undefined, { sensitivity: "base" });
  });
};

export const getCourierRateValidityState = ({
  isActive,
  validUntil,
  validUntilTimezone,
}: {
  isActive?: boolean;
  validUntil?: string | null;
  validUntilTimezone?: string | null;
} = {}): CourierRateValidityState => {
  if (isActive === false || !validUntil) {
    return {
      key: null,
      label: null,
      tooltip: null,
    };
  }

  const validUntilMoment = moment(validUntil);
  if (!validUntilMoment.isValid()) {
    return {
      key: null,
      label: null,
      tooltip: null,
    };
  }

  const now = moment();
  if (validUntilMoment.isBefore(now)) {
    return {
      key: "invalid",
      label: "Expired",
      tooltip: `Expired on ${formatCourierRateValidityDateTime(validUntil, validUntilTimezone)}`,
    };
  }

  const expiringSoonThreshold = moment()
    .add(COURIER_RATE_EXPIRING_SOON_WINDOW_DAYS, "days")
    .endOf("day");
  if (validUntilMoment.isSameOrBefore(expiringSoonThreshold)) {
    return {
      key: "expiring_soon",
      label: "Expiring Soon",
      tooltip: `Valid until ${formatCourierRateValidityDateTime(validUntil, validUntilTimezone)}`,
    };
  }

  return {
    key: null,
    label: null,
    tooltip: null,
  };
};
