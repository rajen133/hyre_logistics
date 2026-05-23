import {
  CountryType,
  GeneralStatusEnum,
  IAddress,
  PackageStatusEnum,
  ReviewEnum,
  ServiceEnum,
  SupportChatStatusEnum,
  UserType,
  VendorUserTypeEnum,
  WalletOwnerTypeEnum,
} from "interfaces";

export function capitalizeFirstLetter(str: string) {
  if (!str) return ""; // Handle empty or undefined input
  // Remove underscores and capitalize first letter
  str = str.replace(/_/g, " ");
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export const getSerialNumber = (index: number, currentPage?: number, pageSize?: number) => {
  const safePage = currentPage && currentPage > 0 ? currentPage : 1;
  const safePageSize = pageSize && pageSize > 0 ? pageSize : 10;
  return (safePage - 1) * safePageSize + index + 1;
};
export const StatusColor = {
  [GeneralStatusEnum.CANCELLED]: "#F44336",
  [GeneralStatusEnum.DONE]: "#4CAF50",
  [GeneralStatusEnum.PENDING]: "#FFC107",
  [GeneralStatusEnum.AMBIGUOUS]: "#673AB7",
};
export function getPackageStatusColor(status: PackageStatusEnum): string {
  const statusColors: Record<PackageStatusEnum, string> = {
    // Initial Inquiry & Order
    [PackageStatusEnum.SHIPMENT_QUERY]: "#FFC107", // Amber
    [PackageStatusEnum.SHIPMENT_ORDERED]: "#FF9800", // Orange

    // Acceptance by Hyre & Vendor
    [PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE]: "#4CAF50", // Green
    [PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR]: "#8BC34A", // Light Green

    // Pickup & Official Booking
    [PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN]: "#03A9F4", // Light Blue
    [PackageStatusEnum.SHIPMENT_DROPPED]: "#2196F3", // Blue
    [PackageStatusEnum.SHIPMENT_BOOKED]: "#3F51B5", // Indigo

    // Warehousing & Forwarding
    [PackageStatusEnum.IN_WAREHOUSE_FACILITY]: "#673AB7", // Deep Purple
    [PackageStatusEnum.SHIPMENT_DISPATCHED_TO_FORWARDER]: "#9C27B0", // Purple

    // Customs Clearance
    [PackageStatusEnum.SHIPMENT_UNDER_CUSTOM_CLEARANCE]: "#E91E63", // Pink
    [PackageStatusEnum.SHIPMENT_IN_CUSTOMS_WAREHOUSE]: "#F44336", // Red
    [PackageStatusEnum.SHIPMENT_DEPARTED]: "#FF5722", // Deep Orange

    // Departure & Transit
    [PackageStatusEnum.SHIPMENT_IN_TRANSIT]: "#795548", // Brown
    [PackageStatusEnum.SHIPMENT_DEPARTED_TRANSIT]: "#607D8B", // Blue Grey

    // Arrival & Destination Processing
    [PackageStatusEnum.SHIPMENT_ARRIVED_DESTINATION]: "#009688", // Teal
    [PackageStatusEnum.SHIPMENT_UNDER_DESTINATION_CUSTOMS_CLEARANCE]: "#00BCD4", // Cyan
    [PackageStatusEnum.SHIPMENT_IN_DESTINATION_WAREHOUSE]: "#4CAF50", // Green

    // Final Delivery Stages
    [PackageStatusEnum.OUT_FOR_DELIVERY]: "#CDDC39", // Lime
    [PackageStatusEnum.SHIPMENT_DELIVERED]: "#8BC34A", // Light Green

    // Rejections & Cancellations
    [PackageStatusEnum.REJECTED_HYRE]: "#F44336", // Red
    [PackageStatusEnum.REJECTED_VENDOR]: "#E91E63", // Pink
    [PackageStatusEnum.CANCELLED]: "#F44336", // Red
  };

  return statusColors[status] || "#000000"; // Default to black if status is unknown
}

const invalidTransitions: Record<SupportChatStatusEnum, SupportChatStatusEnum[]> = {
  [SupportChatStatusEnum.OPEN]: [
    SupportChatStatusEnum.COMPLETED,
    SupportChatStatusEnum.ARCHIVED,
    SupportChatStatusEnum.BLOCKED,
  ],
  [SupportChatStatusEnum.BLOCKED]: [
    SupportChatStatusEnum.COMPLETED,
    SupportChatStatusEnum.ARCHIVED,
    SupportChatStatusEnum.OPEN,
  ],
  [SupportChatStatusEnum.COMPLETED]: [SupportChatStatusEnum.BLOCKED],
  [SupportChatStatusEnum.ARCHIVED]: [
    SupportChatStatusEnum.OPEN,
    SupportChatStatusEnum.BLOCKED,
    SupportChatStatusEnum.COMPLETED,
  ],
};

export const commaSeparator = (number: number) => {
  return number?.toLocaleString("en-IN");
};

export const formatWeight = (value?: number | string, fallback = "0.00") => {
  const numericValue = Number(value);
  return Number.isFinite(numericValue) ? numericValue.toFixed(2) : fallback;
};

export const getAddressHandler = (address: IAddress) => {
  return [address?.street, address?.city, address?.postalCode, address?.county]
    ?.filter((e) => e)
    ?.join(", ");
};
export const calcVolumetricWeight = (l?: number, b?: number, h?: number) => {
  return (l * b * h || 0) / 5000;
};

export const ReviewLabel = {
  [ServiceEnum.HYRE_CARGO]: {
    [UserType.USER]: {
      1: [
        ReviewEnum.VERY_POOR_EXPERIENCE,
        ReviewEnum.PICKUP_DELAYED,
        ReviewEnum.DELIVERY_DAMAGED,
        ReviewEnum.NO_SUPPORT,
        ReviewEnum.RUDE_BEHAVIOR,
        ReviewEnum.UNACCEPTABLE_SERVICE,
        ReviewEnum.WONT_USE_AGAIN,
      ],
      2: [
        ReviewEnum.BELOW_AVERAGE_SERVICE,
        ReviewEnum.MINOR_DAMAGE,
        ReviewEnum.SUPPORT_SLOW,
        ReviewEnum.COULD_BE_BETTER,
        ReviewEnum.MEDIOCRE_COMMUNICATION,
        ReviewEnum.NOT_FULLY_SATISFIED,
      ],
      3: [
        ReviewEnum.AVERAGE_EXPERIENCE,
        ReviewEnum.SERVICE_OKAY,
        ReviewEnum.DELIVERY_FINE,
        ReviewEnum.ROOM_FOR_IMPROVEMENT,
        ReviewEnum.GOT_THE_JOB_DONE,
      ],
      4: [
        ReviewEnum.GOOD_SERVICE_OVERALL,
        ReviewEnum.DELIVERED_ON_TIME,
        ReviewEnum.SAFE_PACKAGING,
        ReviewEnum.RESPONSIVE_SUPPORT,
        ReviewEnum.MINOR_DELAYS_OKAY,
        ReviewEnum.RELIABLE_EXPERIENCE,
        ReviewEnum.WOULD_RECOMMEND,
      ],
      5: [
        ReviewEnum.EXCELLENT_SERVICE,
        ReviewEnum.SUPER_FAST_DELIVERY,
        ReviewEnum.VERY_PROFESSIONAL,
        ReviewEnum.WELL_PACKED_ITEMS,
        ReviewEnum.SMOOTH_PROCESS,
        ReviewEnum.TOP_NOTCH_SUPPORT,
        ReviewEnum.HIGHLY_RECOMMEND,
      ],
    },
    [UserType.INTERNATIONAL_CARGO_VENDOR]: {
      1: [
        ReviewEnum.VENDOR_UNRESPONSIVE,
        ReviewEnum.MISMANAGED_PICKUP,
        ReviewEnum.NO_UPDATES,
        ReviewEnum.LATE_WITHOUT_REASON,
        ReviewEnum.DIDNT_FOLLOW_INSTRUCTIONS,
      ],
      2: [
        ReviewEnum.SLOW_RESPONSE,
        ReviewEnum.SLIGHT_MISCOMMUNICATION,
        ReviewEnum.MILD_DELAY,
        ReviewEnum.PACKAGING_NOT_PROPER,
        ReviewEnum.NEEDS_BETTER_COORDINATION,
      ],
      3: [
        ReviewEnum.AVERAGE_EXPERIENCE,
        ReviewEnum.COULD_IMPROVE_TRACKING,
        ReviewEnum.REASONABLE_EXPERIENCE,
        ReviewEnum.NEUTRAL_EXPERIENCE,
      ],
      4: [
        ReviewEnum.GOOD_SERVICE_OVERALL,
        ReviewEnum.RESPONSIVE_SUPPORT,
        ReviewEnum.HELPFUL_STAFF,
        ReviewEnum.RELIABLE_EXPERIENCE,
      ],
      5: [
        ReviewEnum.EXCELLENT_SERVICE,
        ReviewEnum.SUPER_FAST_DELIVERY,
        ReviewEnum.VERY_PROFESSIONAL,
        ReviewEnum.SUPER_COOPERATIVE,
        ReviewEnum.HANDLED_WELL,
      ],
    },
  },
  [ServiceEnum.HYRE_DOMESTIC_LOGISTIC]: {
    [UserType.USER]: {
      1: [
        ReviewEnum.DRIVER_DIDNT_ARRIVE,
        ReviewEnum.NO_SUPPORT,
        ReviewEnum.DELIVERY_DAMAGED,
        ReviewEnum.UNACCEPTABLE_SERVICE,
        ReviewEnum.VERY_POOR_EXPERIENCE,
      ],
      2: [
        ReviewEnum.SUPPORT_SLOW,
        ReviewEnum.SLIGHT_MISCOMMUNICATION,
        ReviewEnum.BELOW_AVERAGE_SERVICE,
        ReviewEnum.NOT_FULLY_SATISFIED,
        ReviewEnum.MEDIOCRE_COMMUNICATION,
      ],
      3: [
        ReviewEnum.AVERAGE_EXPERIENCE,
        ReviewEnum.DELIVERY_FINE,
        ReviewEnum.ROOM_FOR_IMPROVEMENT,
        ReviewEnum.NEUTRAL_EXPERIENCE,
      ],
      4: [
        ReviewEnum.GOOD_SERVICE_OVERALL,
        ReviewEnum.PROMPT_DELIVERY,
        ReviewEnum.KEPT_ME_UPDATED,
        ReviewEnum.SATISFIED_OVERALL,
        ReviewEnum.SAFE_PACKAGING,
      ],
      5: [
        ReviewEnum.EXCELLENT_SERVICE,
        ReviewEnum.SUPER_FAST_DELIVERY,
        ReviewEnum.FRIENDLY_STAFF,
        ReviewEnum.SMOOTH_PROCESS,
        ReviewEnum.HIGHLY_RECOMMEND,
      ],
    },
    [UserType.INTERNATIONAL_CARGO_VENDOR]: {
      1: [
        ReviewEnum.VENDOR_UNRESPONSIVE,
        ReviewEnum.MISMANAGED_PICKUP,
        ReviewEnum.NO_UPDATES,
        ReviewEnum.UNACCEPTABLE_SERVICE,
        ReviewEnum.LATE_WITHOUT_REASON,
      ],
      2: [
        ReviewEnum.SLOW_RESPONSE,
        ReviewEnum.BELOW_AVERAGE_SERVICE,
        ReviewEnum.SLIGHT_MISCOMMUNICATION,
        ReviewEnum.SUPPORT_SLOW,
      ],
      3: [
        ReviewEnum.AVERAGE_EXPERIENCE,
        ReviewEnum.SERVICE_OKAY,
        ReviewEnum.SLIGHT_COORDINATION_LAG,
        ReviewEnum.REASONABLE_EXPERIENCE,
      ],
      4: [
        ReviewEnum.GOOD_SERVICE_OVERALL,
        ReviewEnum.RESPONSIVE_SUPPORT,
        ReviewEnum.SAFE_PACKAGING,
        ReviewEnum.HELPFUL_STAFF,
      ],
      5: [
        ReviewEnum.EXCELLENT_SERVICE,
        ReviewEnum.CLEAR_UPDATES,
        ReviewEnum.PERFECT_COORDINATION,
        ReviewEnum.SUPER_COOPERATIVE,
        ReviewEnum.HANDLED_WELL,
      ],
    },
  },
};

export const getPhoneWithCountryCode = (phone: string, country: CountryType) => {
  if (!phone) return "";
  const countryCode = CountryPhoneCodes[country || CountryType.NEPAL];
  const compactPhone = stripPhoneCountryCode(phone, country);

  return `${countryCode} ${compactPhone}`;
};

const getNormalizedCountryCallingCode = (code: string) =>
  code.replace(/\s+/g, "").replace(/-/g, "");

const getCountryCallingCodeDigits = (code: string) =>
  getNormalizedCountryCallingCode(code).replace(/\D/g, "");

const getAllCountryCallingCodeDigits = () =>
  Array.from(new Set(Object.values(CountryPhoneCodes).map(getCountryCallingCodeDigits))).sort(
    (left, right) => right.length - left.length
  );

export const stripPhoneCountryCode = (phone: string, country?: CountryType) => {
  const compactPhone = String(phone || "").replace(/\s+/g, "");
  if (!compactPhone) return "";

  const currentCountry = country || CountryType.NEPAL;
  const currentCode = CountryPhoneCodes[currentCountry];
  const currentDigits = getCountryCallingCodeDigits(currentCode);

  const stripMatchingPrefix = (digits: string, value: string) => {
    if (!digits) return value;
    if (value.startsWith(`+${digits}`)) return value.slice(digits.length + 1);
    if (value.startsWith(digits)) return value.slice(digits.length);
    return value;
  };

  let normalized = stripMatchingPrefix(currentDigits, compactPhone);
  if (normalized !== compactPhone) {
    return normalized.startsWith("+") ? normalized.slice(1) : normalized;
  }

  if (compactPhone.startsWith("+")) {
    const otherDigits = getAllCountryCallingCodeDigits().filter(
      (digits) => digits !== currentDigits
    );
    for (const digits of otherDigits) {
      const stripped = stripMatchingPrefix(digits, compactPhone);
      if (stripped !== compactPhone) {
        return stripped.startsWith("+") ? stripped.slice(1) : stripped;
      }
    }
  }

  return compactPhone.startsWith("+") ? compactPhone.slice(1) : compactPhone;
};
export const CountryPhoneCodes: Record<CountryType, string> = {
  [CountryType.AFGHANISTAN]: "+93",
  [CountryType.ALBANIA]: "+355",
  [CountryType.ALGERIA]: "+213",
  [CountryType.ANDORRA]: "+376",
  [CountryType.ANGOLA]: "+244",
  [CountryType.ARGENTINA]: "+54",
  [CountryType.ARMENIA]: "+374",
  [CountryType.AUSTRALIA]: "+61",
  [CountryType.AUSTRIA]: "+43",
  [CountryType.AZERBAIJAN]: "+994",
  [CountryType.HONG_KONG]: "+852",
  ANTIGUA_AND_BARBUDA: "+1-268",
  BAHAMAS: "+1-242",
  BAHRAIN: "+973",
  BANGLADESH: "+880",
  BARBADOS: "+1-246",
  BELARUS: "+375",
  BELGIUM: "+32",
  BELIZE: "+501",
  BENIN: "+229",
  BHUTAN: "+975",
  BOLIVIA: "+591",
  BOSNIA_AND_HERZEGOVINA: "+387",
  BOTSWANA: "+267",
  BRAZIL: "+55",
  BRUNEI: "+673",
  BULGARIA: "+359",
  BURKINA_FASO: "+226",
  BURUNDI: "+257",
  CABO_VERDE: "+238",
  CAMBODIA: "+855",
  CAMEROON: "+237",
  CANADA: "+1",
  CENTRAL_AFRICAN_REPUBLIC: "+236",
  CHAD: "+235",
  CHILE: "+56",
  CHINA: "+86",
  COLOMBIA: "+57",
  COMOROS: "+269",
  CONGO: "+242",
  COSTA_RICA: "+506",
  CROATIA: "+385",
  CUBA: "+53",
  CYPRUS: "+357",
  CZECH_REPUBLIC: "+420",
  DENMARK: "+45",
  DJIBOUTI: "+253",
  DOMINICA: "+1-767",
  DOMINICAN_REPUBLIC: "+1-809",
  DR_CONGO: "+243",
  ECUADOR: "+593",
  EGYPT: "+20",
  EL_SALVADOR: "+503",
  EQUATORIAL_GUINEA: "+240",
  ERITREA: "+291",
  ESTONIA: "+372",
  ESWATINI: "+268",
  ETHIOPIA: "+251",
  FIJI: "+679",
  FINLAND: "+358",
  FRANCE: "+33",
  GABON: "+241",
  GAMBIA: "+220",
  GEORGIA: "+995",
  GERMANY: "+49",
  GHANA: "+233",
  GREECE: "+30",
  GRENADA: "+1-473",
  GUATEMALA: "+502",
  GUINEA: "+224",
  GUINEA_BISSAU: "+245",
  GUYANA: "+592",
  HAITI: "+509",
  HONDURAS: "+504",
  HUNGARY: "+36",
  ICELAND: "+354",
  INDIA: "+91",
  INDONESIA: "+62",
  IRAN: "+98",
  IRAQ: "+964",
  IRELAND: "+353",
  ISRAEL: "+972",
  ITALY: "+39",
  IVORY_COAST: "+225",
  JAMAICA: "+1-876",
  JAPAN: "+81",
  JORDAN: "+962",
  KAZAKHSTAN: "+7",
  KENYA: "+254",
  KIRIBATI: "+686",
  KUWAIT: "+965",
  KYRGYZSTAN: "+996",
  LAOS: "+856",
  LATVIA: "+371",
  LEBANON: "+961",
  LESOTHO: "+266",
  LIBERIA: "+231",
  LIBYA: "+218",
  LIECHTENSTEIN: "+423",
  LITHUANIA: "+370",
  LUXEMBOURG: "+352",
  MACAU: "+853",
  MADAGASCAR: "+261",
  MALAWI: "+265",
  MALAYSIA: "+60",
  MALDIVES: "+960",
  MALI: "+223",
  MALTA: "+356",
  MARSHALL_ISLANDS: "+692",
  MAURITANIA: "+222",
  MAURITIUS: "+230",
  MEXICO: "+52",
  MICRONESIA: "+691",
  MOLDOVA: "+373",
  MONACO: "+377",
  MONGOLIA: "+976",
  MONTENEGRO: "+382",
  MOROCCO: "+212",
  MOZAMBIQUE: "+258",
  MYANMAR: "+95",
  NAMIBIA: "+264",
  NAURU: "+674",
  NEPAL: "+977",
  NETHERLANDS: "+31",
  NEW_ZEALAND: "+64",
  NICARAGUA: "+505",
  NIGER: "+227",
  NIGERIA: "+234",
  NORTH_KOREA: "+850",
  NORTH_MACEDONIA: "+389",
  NORWAY: "+47",
  OMAN: "+968",
  PAKISTAN: "+92",
  PALAU: "+680",
  PALESTINE: "+970",
  PANAMA: "+507",
  PAPUA_NEW_GUINEA: "+675",
  PARAGUAY: "+595",
  PERU: "+51",
  PHILIPPINES: "+63",
  POLAND: "+48",
  PORTUGAL: "+351",
  QATAR: "+974",
  ROMANIA: "+40",
  RUSSIA: "+7",
  RWANDA: "+250",
  SAINT_KITTS_AND_NEVIS: "+1-869",
  SAINT_LUCIA: "+1-758",
  SAINT_VINCENT_AND_THE_GRENADINES: "+1-784",
  SAMOA: "+685",
  SAN_MARINO: "+378",
  SAO_TOME_AND_PRINCIPE: "+239",
  SAUDI_ARABIA: "+966",
  SENEGAL: "+221",
  SERBIA: "+381",
  SEYCHELLES: "+248",
  SIERRA_LEONE: "+232",
  SINGAPORE: "+65",
  SLOVAKIA: "+421",
  SLOVENIA: "+386",
  SOLOMON_ISLANDS: "+677",
  SOMALIA: "+252",
  SOUTH_AFRICA: "+27",
  SOUTH_KOREA: "+82",
  SOUTH_SUDAN: "+211",
  SPAIN: "+34",
  SRI_LANKA: "+94",
  SUDAN: "+249",
  SURINAME: "+597",
  SWEDEN: "+46",
  SWITZERLAND: "+41",
  SYRIA: "+963",
  TAIWAN: "+886",
  TAJIKISTAN: "+992",
  TANZANIA: "+255",
  THAILAND: "+66",
  TIMOR_LESTE: "+670",
  TOGO: "+228",
  TONGA: "+676",
  TRINIDAD_AND_TOBAGO: "+1-868",
  TUNISIA: "+216",
  TURKEY: "+90",
  TURKMENISTAN: "+993",
  TUVALU: "+688",
  UGANDA: "+256",
  UKRAINE: "+380",
  UNITED_ARAB_EMIRATES: "+971",
  UNITED_KINGDOM: "+44",
  UNITED_STATES: "+1",
  URUGUAY: "+598",
  UZBEKISTAN: "+998",
  VANUATU: "+678",
  VATICAN_CITY: "+379",
  VENEZUELA: "+58",
  VIETNAM: "+84",
  YEMEN: "+967",
  ZAMBIA: "+260",
  ZIMBABWE: "+263",
};

export const CountryIsoCodes: Record<CountryType, string> = {
  [CountryType.AFGHANISTAN]: "AF",
  [CountryType.ALBANIA]: "AL",
  [CountryType.ALGERIA]: "DZ",
  [CountryType.ANDORRA]: "AD",
  [CountryType.ANGOLA]: "AO",
  [CountryType.ANTIGUA_AND_BARBUDA]: "AG",
  [CountryType.ARGENTINA]: "AR",
  [CountryType.ARMENIA]: "AM",
  [CountryType.AUSTRALIA]: "AU",
  [CountryType.AUSTRIA]: "AT",
  [CountryType.AZERBAIJAN]: "AZ",
  [CountryType.BAHAMAS]: "BS",
  [CountryType.BAHRAIN]: "BH",
  [CountryType.BANGLADESH]: "BD",
  [CountryType.BARBADOS]: "BB",
  [CountryType.BELARUS]: "BY",
  [CountryType.BELGIUM]: "BE",
  [CountryType.BELIZE]: "BZ",
  [CountryType.BENIN]: "BJ",
  [CountryType.BHUTAN]: "BT",
  [CountryType.BOLIVIA]: "BO",
  [CountryType.BOSNIA_AND_HERZEGOVINA]: "BA",
  [CountryType.BOTSWANA]: "BW",
  [CountryType.BRAZIL]: "BR",
  [CountryType.BRUNEI]: "BN",
  [CountryType.BULGARIA]: "BG",
  [CountryType.BURKINA_FASO]: "BF",
  [CountryType.BURUNDI]: "BI",
  [CountryType.CABO_VERDE]: "CV",
  [CountryType.CAMBODIA]: "KH",
  [CountryType.CAMEROON]: "CM",
  [CountryType.CANADA]: "CA",
  [CountryType.CENTRAL_AFRICAN_REPUBLIC]: "CF",
  [CountryType.CHAD]: "TD",
  [CountryType.CHILE]: "CL",
  [CountryType.CHINA]: "CN",
  [CountryType.COLOMBIA]: "CO",
  [CountryType.COMOROS]: "KM",
  [CountryType.CONGO]: "CG",
  [CountryType.COSTA_RICA]: "CR",
  [CountryType.CROATIA]: "HR",
  [CountryType.CUBA]: "CU",
  [CountryType.CYPRUS]: "CY",
  [CountryType.CZECH_REPUBLIC]: "CZ",
  [CountryType.DENMARK]: "DK",
  [CountryType.DJIBOUTI]: "DJ",
  [CountryType.DOMINICA]: "DM",
  [CountryType.DOMINICAN_REPUBLIC]: "DO",
  [CountryType.DR_CONGO]: "CD",
  [CountryType.ECUADOR]: "EC",
  [CountryType.EGYPT]: "EG",
  [CountryType.EL_SALVADOR]: "SV",
  [CountryType.EQUATORIAL_GUINEA]: "GQ",
  [CountryType.ERITREA]: "ER",
  [CountryType.ESTONIA]: "EE",
  [CountryType.ESWATINI]: "SZ",
  [CountryType.ETHIOPIA]: "ET",
  [CountryType.FIJI]: "FJ",
  [CountryType.FINLAND]: "FI",
  [CountryType.FRANCE]: "FR",
  [CountryType.GABON]: "GA",
  [CountryType.GAMBIA]: "GM",
  [CountryType.GEORGIA]: "GE",
  [CountryType.GERMANY]: "DE",
  [CountryType.GHANA]: "GH",
  [CountryType.GREECE]: "GR",
  [CountryType.GRENADA]: "GD",
  [CountryType.GUATEMALA]: "GT",
  [CountryType.GUINEA]: "GN",
  [CountryType.GUINEA_BISSAU]: "GW",
  [CountryType.GUYANA]: "GY",
  [CountryType.HAITI]: "HT",
  [CountryType.HONDURAS]: "HN",
  [CountryType.HONG_KONG]: "HK",
  [CountryType.HUNGARY]: "HU",
  [CountryType.ICELAND]: "IS",
  [CountryType.INDIA]: "IN",
  [CountryType.INDONESIA]: "ID",
  [CountryType.IRAN]: "IR",
  [CountryType.IRAQ]: "IQ",
  [CountryType.IRELAND]: "IE",
  [CountryType.ISRAEL]: "IL",
  [CountryType.ITALY]: "IT",
  [CountryType.IVORY_COAST]: "CI",
  [CountryType.JAMAICA]: "JM",
  [CountryType.JAPAN]: "JP",
  [CountryType.JORDAN]: "JO",
  [CountryType.KAZAKHSTAN]: "KZ",
  [CountryType.KENYA]: "KE",
  [CountryType.KIRIBATI]: "KI",
  [CountryType.KUWAIT]: "KW",
  [CountryType.KYRGYZSTAN]: "KG",
  [CountryType.LAOS]: "LA",
  [CountryType.LATVIA]: "LV",
  [CountryType.LEBANON]: "LB",
  [CountryType.LESOTHO]: "LS",
  [CountryType.LIBERIA]: "LR",
  [CountryType.LIBYA]: "LY",
  [CountryType.LIECHTENSTEIN]: "LI",
  [CountryType.LITHUANIA]: "LT",
  [CountryType.LUXEMBOURG]: "LU",
  [CountryType.MACAU]: "MO",
  [CountryType.MADAGASCAR]: "MG",
  [CountryType.MALAWI]: "MW",
  [CountryType.MALAYSIA]: "MY",
  [CountryType.MALDIVES]: "MV",
  [CountryType.MALI]: "ML",
  [CountryType.MALTA]: "MT",
  [CountryType.MARSHALL_ISLANDS]: "MH",
  [CountryType.MAURITANIA]: "MR",
  [CountryType.MAURITIUS]: "MU",
  [CountryType.MEXICO]: "MX",
  [CountryType.MICRONESIA]: "FM",
  [CountryType.MOLDOVA]: "MD",
  [CountryType.MONACO]: "MC",
  [CountryType.MONGOLIA]: "MN",
  [CountryType.MONTENEGRO]: "ME",
  [CountryType.MOROCCO]: "MA",
  [CountryType.MOZAMBIQUE]: "MZ",
  [CountryType.MYANMAR]: "MM",
  [CountryType.NAMIBIA]: "NA",
  [CountryType.NAURU]: "NR",
  [CountryType.NEPAL]: "NP",
  [CountryType.NETHERLANDS]: "NL",
  [CountryType.NEW_ZEALAND]: "NZ",
  [CountryType.NICARAGUA]: "NI",
  [CountryType.NIGER]: "NE",
  [CountryType.NIGERIA]: "NG",
  [CountryType.NORTH_KOREA]: "KP",
  [CountryType.NORTH_MACEDONIA]: "MK",
  [CountryType.NORWAY]: "NO",
  [CountryType.OMAN]: "OM",
  [CountryType.PAKISTAN]: "PK",
  [CountryType.PALAU]: "PW",
  [CountryType.PALESTINE]: "PS",
  [CountryType.PANAMA]: "PA",
  [CountryType.PAPUA_NEW_GUINEA]: "PG",
  [CountryType.PARAGUAY]: "PY",
  [CountryType.PERU]: "PE",
  [CountryType.PHILIPPINES]: "PH",
  [CountryType.POLAND]: "PL",
  [CountryType.PORTUGAL]: "PT",
  [CountryType.QATAR]: "QA",
  [CountryType.ROMANIA]: "RO",
  [CountryType.RUSSIA]: "RU",
  [CountryType.RWANDA]: "RW",
  [CountryType.SAINT_KITTS_AND_NEVIS]: "KN",
  [CountryType.SAINT_LUCIA]: "LC",
  [CountryType.SAINT_VINCENT_AND_THE_GRENADINES]: "VC",
  [CountryType.SAMOA]: "WS",
  [CountryType.SAN_MARINO]: "SM",
  [CountryType.SAO_TOME_AND_PRINCIPE]: "ST",
  [CountryType.SAUDI_ARABIA]: "SA",
  [CountryType.SENEGAL]: "SN",
  [CountryType.SERBIA]: "RS",
  [CountryType.SEYCHELLES]: "SC",
  [CountryType.SIERRA_LEONE]: "SL",
  [CountryType.SINGAPORE]: "SG",
  [CountryType.SLOVAKIA]: "SK",
  [CountryType.SLOVENIA]: "SI",
  [CountryType.SOLOMON_ISLANDS]: "SB",
  [CountryType.SOMALIA]: "SO",
  [CountryType.SOUTH_AFRICA]: "ZA",
  [CountryType.SOUTH_KOREA]: "KR",
  [CountryType.SOUTH_SUDAN]: "SS",
  [CountryType.SPAIN]: "ES",
  [CountryType.SRI_LANKA]: "LK",
  [CountryType.SUDAN]: "SD",
  [CountryType.SURINAME]: "SR",
  [CountryType.SWEDEN]: "SE",
  [CountryType.SWITZERLAND]: "CH",
  [CountryType.SYRIA]: "SY",
  [CountryType.TAIWAN]: "TW",
  [CountryType.TAJIKISTAN]: "TJ",
  [CountryType.TANZANIA]: "TZ",
  [CountryType.THAILAND]: "TH",
  [CountryType.TIMOR_LESTE]: "TL",
  [CountryType.TOGO]: "TG",
  [CountryType.TONGA]: "TO",
  [CountryType.TRINIDAD_AND_TOBAGO]: "TT",
  [CountryType.TUNISIA]: "TN",
  [CountryType.TURKEY]: "TR",
  [CountryType.TURKMENISTAN]: "TM",
  [CountryType.TUVALU]: "TV",
  [CountryType.UGANDA]: "UG",
  [CountryType.UKRAINE]: "UA",
  [CountryType.UNITED_ARAB_EMIRATES]: "AE",
  [CountryType.UNITED_KINGDOM]: "GB",
  [CountryType.UNITED_STATES]: "US",
  [CountryType.URUGUAY]: "UY",
  [CountryType.UZBEKISTAN]: "UZ",
  [CountryType.VANUATU]: "VU",
  [CountryType.VATICAN_CITY]: "VA",
  [CountryType.VENEZUELA]: "VE",
  [CountryType.VIETNAM]: "VN",
  [CountryType.YEMEN]: "YE",
  [CountryType.ZAMBIA]: "ZM",
  [CountryType.ZIMBABWE]: "ZW",
};

export const getCountryFlag = (country?: CountryType | string) => {
  const countryCode = CountryIsoCodes[country as CountryType];
  if (!countryCode) return "";

  return countryCode
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
};

export function enumToObject<Type = string>(enumObject: object): Type[] {
  return Object.values(enumObject) as Type[];
}

export const isVendor = (userType: UserType) => {
  return enumToObject(VendorUserTypeEnum).includes(userType.toString());
};

export function toWalletType(userType: UserType): WalletOwnerTypeEnum {
  if (isVendor(userType)) {
    return WalletOwnerTypeEnum.VENDOR;
  }
  if (userType === UserType.HYRE) {
    return WalletOwnerTypeEnum.HYRE;
  }
  return WalletOwnerTypeEnum.CUSTOMER;
}

export function walletToUserType(walletType: WalletOwnerTypeEnum): UserType {
  if (walletType === WalletOwnerTypeEnum.HYRE) {
    return UserType.HYRE;
  }
  if (walletType === WalletOwnerTypeEnum.CUSTOMER) {
    return UserType.USER;
  }
  return UserType.INTERNATIONAL_CARGO_VENDOR;
}
