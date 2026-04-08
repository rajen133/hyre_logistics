import { ICarrier } from "interfaces";

type CourierRateRecord = {
  _id: string;
  sourceCountry?: string;
  destinationCountry?: string;
  deliveryType?: string;
  carrierId?: string;
  baseCharge?: number;
};

type CarrierOption = {
  _id: string;
  name: string;
};

export type CouponCountryGroup = {
  key: string;
  name: string;
  sourceCountry: string;
  deliveryTypes: string[];
  carriers: Record<string, ICarrier[]>;
  deliveryCount: number;
};

export type CouponSourceGroup = {
  sourceCountry: string;
  countries: CouponCountryGroup[];
};

const UNKNOWN_COUNTRY = "UNKNOWN";
const ensureArrayBucket = <T>(record: Record<string, T[]>, key: string) => {
  if (!record[key]) {
    record[key] = [];
  }

  return record[key];
};

const pushUnique = <T>(items: T[], value: T) => {
  if (!items.includes(value)) {
    items.push(value);
  }
};

export const getCouponCountryKey = (sourceCountry?: string, destinationCountry?: string) =>
  `${sourceCountry || UNKNOWN_COUNTRY}::${destinationCountry || UNKNOWN_COUNTRY}`;

const getNormalizedCountry = (country?: string) => country || UNKNOWN_COUNTRY;

export const buildCouponSourceGroups = (
  courierRates: CourierRateRecord[] = [],
  carrierOptions: CarrierOption[] = []
): CouponSourceGroup[] => {
  const groupedBySource = new Map<string, Map<string, CouponCountryGroup>>();

  courierRates.forEach((item) => {
    const sourceCountry = getNormalizedCountry(item.sourceCountry);
    const destinationCountry = getNormalizedCountry(item.destinationCountry);
    const deliveryTypeId = item.deliveryType;
    const countryKey = getCouponCountryKey(sourceCountry, destinationCountry);

    if (!groupedBySource.has(sourceCountry)) {
      groupedBySource.set(sourceCountry, new Map());
    }

    const sourceMap = groupedBySource.get(sourceCountry)!;

    if (!sourceMap.has(countryKey)) {
      sourceMap.set(countryKey, {
        key: countryKey,
        name: destinationCountry,
        sourceCountry,
        deliveryTypes: [],
        carriers: {},
        deliveryCount: 0,
      });
    }

    const countryGroup = sourceMap.get(countryKey)!;

    if (!deliveryTypeId) return;

    pushUnique(countryGroup.deliveryTypes, deliveryTypeId);

    if (!item.carrierId) return;

    const carrierName =
      carrierOptions.find((carrier) => carrier._id === item.carrierId)?.name || item.carrierId;

    ensureArrayBucket(countryGroup.carriers, deliveryTypeId).push({
      id: item.carrierId,
      name: carrierName,
      courierRateId: item._id,
      baseCharge: item.baseCharge ?? 0,
      price: `${item.baseCharge ?? 0}`,
    });
  });

  return Array.from(groupedBySource.entries()).map(([sourceCountry, countriesMap]) => ({
    sourceCountry,
    countries: Array.from(countriesMap.values()).map((country) => ({
      ...country,
      deliveryCount: country.deliveryTypes.length,
    })),
  }));
};

export const getCouponSelectedRateIds = (
  selectedCourierRateIdsByCountry: Record<string, string[]>
) => Array.from(new Set(Object.values(selectedCourierRateIdsByCountry).flat().filter(Boolean)));

export const getInitialCouponSelectionState = (
  courierRates: CourierRateRecord[] = [],
  selectedCourierRateIds: string[] = []
) => {
  const selectedIdSet = new Set(selectedCourierRateIds);
  const visibleDeliveryTypes: Record<string, string[]> = {};
  const selectedCourierRateIdsByCountry: Record<string, string[]> = {};
  let initialSourceCountry: string | undefined;

  courierRates.forEach((item) => {
    if (!selectedIdSet.has(item._id)) return;

    const sourceCountry = getNormalizedCountry(item.sourceCountry);
    const countryKey = getCouponCountryKey(sourceCountry, item.destinationCountry);
    const deliveryTypeId = item.deliveryType;

    pushUnique(ensureArrayBucket(selectedCourierRateIdsByCountry, countryKey), item._id);

    if (deliveryTypeId) {
      pushUnique(ensureArrayBucket(visibleDeliveryTypes, countryKey), deliveryTypeId);
    }

    initialSourceCountry ||= sourceCountry;
  });

  return {
    visibleDeliveryTypes,
    selectedCourierRateIdsByCountry,
    initialSourceCountry,
  };
};
