import {
  DiscountAmountTypeEnum,
  BookStatusEnum,
  IconTypeEnum,
  InvoiceInterface,
  LeaveRequestStatusEnum,
  PermissionInterface,
  SelectOptionInterface,
  StatusColorEnum,
  TargetEnum,
} from "interfaces";
import { getIconHelper } from "./index";
import { EXCEL_EXTENSION, IMAGE_EXTENSION, PDF_EXTENSION } from "configs";
import NumberConverter from "number-to-words";
import moment from "moment";

export function getFileDetails(filename: string) {
  const ImageIcon = getIconHelper(IconTypeEnum.Images);
  const ExcelIcon = getIconHelper(IconTypeEnum.EXCEL);
  const PDFIcon = getIconHelper(IconTypeEnum.PDF);
  if (!filename) {
    return {
      isImage: false,
      extension: "",
      name: "",
      isPDF: false,
      isExcel: false,
      Icon: PDFIcon,
    };
  }
  const fileExtension = filename.split(".").pop().toLowerCase();
  let decode = filename?.split("/");
  let name = decode[decode?.length - 1];

  const isImage = IMAGE_EXTENSION?.includes("." + fileExtension);
  const isPDF = PDF_EXTENSION?.includes("." + fileExtension);
  const isExcel = EXCEL_EXTENSION?.includes("." + fileExtension);

  return {
    isImage,
    isPDF,
    isExcel,
    name,
    extension: fileExtension,
    Icon: isExcel ? ExcelIcon : isPDF ? PDFIcon : ImageIcon,
  };
}
export function downloadFileHandler(url: string, filename: string) {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.setAttribute("download", filename);

  // Append to html link element page
  document.body.appendChild(link);

  // Start download
  link.click();

  // Clean up and remove the link
  link.parentNode.removeChild(link);
}
export const GenderOptionObj = {
  0: "Male",
  1: "Female",
  2: "Other",
};
export const MaritalOptionObj = {
  0: "Married",
  1: "Un-married",
};

export const HealthOptionObj = {
  0: "Healthy",
  1: "Mild Disease",
  2: "Complicated Disease",
};
export const DecodeDayValue = {
  0: "Sun",
  1: "Mon",
  2: "Tue",
  3: "Wed",
  4: "Thu",
  5: "Fri",
  6: "Sat",
};
export const DecodeFiscalMonthValue = {
  1: "SHRAWAN",
  2: "BHADRA",
  3: "ASHWIN",
  4: "KARTIK",
  5: "MANGSIR",
  6: "POUSH",
  7: "MAGH",
  8: "FALGUN",
  9: "CHAITRA",
  10: "BAISHAKH",
  11: "JESTHA",
  12: "ASHAD",
};

export function commaSeparator(number: any) {
  if (!number) return number;
  return new Intl.NumberFormat("en-IN").format(number);
}
export function capitalizeAfterSpace(
  str: string,
  capitalizeFirstLetterOnly?: boolean,
) {
  if (!str) return;
  if (capitalizeFirstLetterOnly) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  return str
    ?.toLowerCase()
    .replaceAll("_", " ")
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
export function getFullNameHandler(student: {
  first_name?: string;
  middle_name?: string;
  last_name?: string;
}) {
  return `${student?.first_name || ""} ${student?.middle_name || ""} ${
    student?.last_name || ""
  }`;
}

export function validateDateHandler(
  dateInput: any,
  dateValidation: {
    minDate?: Date;
    maxDate?: Date;
    pastOnly?: boolean;
    futureOnly?: boolean;
    todayAlso?: boolean;
  },
) {
  const selectedDate = new Date(dateInput);
  const currentDate = new Date();
  if (dateValidation?.todayAlso) {
    selectedDate.setHours(0, 0, 0, 0);
    currentDate.setHours(0, 0, 0, 0);
  }
  let message,
    isError = false;
  if (dateValidation.minDate) {
    if (selectedDate < new Date(dateValidation.minDate)) {
      message =
        "Date must be greater than or equal to " + dateValidation.minDate;
      isError = true;
    }
  }

  if (dateValidation.maxDate) {
    if (selectedDate > new Date(dateValidation.maxDate)) {
      message = "Date must be less than or equal to " + dateValidation.maxDate;
      isError = true;
    }
  }

  if (dateValidation.pastOnly && selectedDate > currentDate) {
    message = "Please select a past date";
    isError = true;
  }

  if (dateValidation.futureOnly && selectedDate < currentDate) {
    message = "Please select a future date";
    isError = true;
  }
  return {
    message,
    isError,
  };
}

export const searchArrayObjectHandler = (data: any[], searchText: string) => {
  return data.filter((e) => {
    return (() => {
      let isFound = false;
      let objectValues = Object.values(e);
      if (
        JSON.stringify(objectValues)
          ?.toString()
          ?.toLowerCase()
          ?.includes(searchText?.toLowerCase())
      ) {
        isFound = true;
      }
      return isFound;
    })();
  });
};

export const decodeTargetNameHandler = (target: TargetEnum) => {
  switch (target) {
    case TargetEnum.ALL:
      return "All";
    case TargetEnum.ALL_STAFFS:
      return "Staffs";
    case TargetEnum.OTHER_STAFFS:
      return "Other Staffs";
    case TargetEnum.STUDENTS:
      return "Students";
    case TargetEnum.TEACHERS:
      return "Teachers";
    case TargetEnum.PARENTS:
      return "Parents";
    case TargetEnum.STUDENT_TEACHER:
      return "Teachers and Students";
    case TargetEnum.OTHERS:
      return "Others";
    default:
      return "Unknown";
  }
};

export const decodeBookStatusHandler = (status: BookStatusEnum) => {
  let label: string, color: string, bgColor: string;
  switch (status) {
    case BookStatusEnum.TAKEN:
      label = "Issued";
      color = "text-blue-500";
      bgColor = "bg-blue-100";
      break;
    case BookStatusEnum.RESERVED:
      label = "Reserved";
      color = "text-yellow-500";
      bgColor = "bg-yellow-100";
      break;
    default:
      label = "Available";
      color = "text-green-500";
      bgColor = "bg-green-100";
  }
  return {
    label,
    color,
    bgColor,
  };
};

export const getRemainingOptionsHandler = (
  ownValue: string,
  selectedOptions: string[],
  options: SelectOptionInterface[],
): SelectOptionInterface[] => {
  return options?.filter((e) => {
    if (
      e?.value === ownValue ||
      !selectedOptions?.some((_e) => _e == e?.value)
    ) {
      return true;
    }
  });
};

export const FiscalMonthConstant = [
  "",
  "Shrawan",
  "Bhadra",
  "Ashwin",
  "Kartik",
  "Mangsir",
  "Poush",
  "Magh",
  "Falgun",
  "Chaitra",
  "Baishakh",
  "Jestha",
  "Ashad",
];

export const getDiscountSummaryHandler = ({
  total,
  sub_total,
  discount,
  mode = DiscountAmountTypeEnum.AMOUNT,
}: {
  total?: number;
  discount: number;
  sub_total?: number;
  mode?: DiscountAmountTypeEnum;
}): {
  total: number;
  discount_amount: number;
  sub_total: number;
  discount_percentage: number;
} => {
  let temp_total_amount: number = total || 0;
  let temp_sub_total_amount: number = sub_total || 0;
  let temp_discount_amount: number = discount || 0;
  let temp_discount_percentage: number = discount || 0;

  if (mode === DiscountAmountTypeEnum.AMOUNT) {
    if (sub_total) {
      temp_total_amount = sub_total - discount;
    } else if (total) {
      temp_sub_total_amount = total + discount;
    }
    temp_discount_percentage =
      ((temp_sub_total_amount - temp_total_amount) / temp_sub_total_amount) *
      100;
  } else if (mode === DiscountAmountTypeEnum.PERCENTAGE) {
    if (sub_total) {
      temp_discount_amount = sub_total * (discount / 100);
      temp_total_amount = sub_total - temp_discount_amount;
    } else if (total) {
      temp_sub_total_amount = total - total * (discount / 100);
      temp_discount_amount = total - temp_sub_total_amount;
    }
    temp_discount_percentage = discount || 0;
  }

  return {
    total: temp_total_amount,
    discount_amount: temp_discount_amount,
    sub_total: temp_sub_total_amount,
    discount_percentage: temp_discount_percentage,
  };
};

export const getInvoiceAmountSummary = (invoice: InvoiceInterface) => {
  const sub_total_amount = (() => {
    const tax_subTotal =
      (invoice?.invoice?.taxable_amount || 0) +
      (invoice?.invoice?.total_taxable_discount || 0);
    const non_tax_subTotal = (invoice?.invoice?.total_fees || 0) - tax_subTotal;
    return {
      taxable: tax_subTotal,
      non_taxable: non_tax_subTotal,
    };
  })();
  const discount_amount = (() => {
    return {
      taxable: invoice?.invoice?.total_taxable_discount || 0,
      non_taxable:
        (invoice?.invoice?.total_discount || 0) -
        (invoice?.invoice?.total_taxable_discount || 0),
    };
  })();
  const discountedAmount = (() => {
    return {
      taxable: sub_total_amount?.taxable - discount_amount?.taxable,
      non_taxable: sub_total_amount?.non_taxable - discount_amount?.non_taxable,
    };
  })();
  const taxAmount = invoice?.invoice?.total_tax || 0;

  return {
    sub_total_amount: sub_total_amount,
    discount_amount: discount_amount,
    discounted_amount: discountedAmount,
    tax_amount: taxAmount,
    total_amount: {
      taxable: discountedAmount?.taxable + taxAmount,
      non_taxable: discountedAmount?.non_taxable,
      total: invoice?.invoice?.total_invoice_amount,
    },
  };
};

export const convertNumberToWordHandler = (amount: number) => {
  return `${capitalizeAfterSpace(
    NumberConverter?.toWords(amount).replace(",", " ")?.replace("-", " "),
    true,
  )} only.`;
};

export const getDateRangeHandler = (startDate: string, endDate: string) => {
  if (!startDate || !endDate) return [];
  let date: string[] = [];
  while (moment(startDate) <= moment(endDate)) {
    date.push(startDate);
    startDate = moment(startDate).add(1, "days").format("YYYY-MM-DD");
  }
  return date;
};

export const getBusinessPermissionFormatHandler = (value: {
  [name: string]: PermissionInterface[];
}) => {
  let array = [];
  for (let key in value) {
    array.push(`// ${key.toUpperCase()}`);

    for (let permission of value[key]) {
      let keyName = permission.slug.replaceAll("-", "_");
      array.push(`${keyName.toUpperCase()} = '${permission.slug}'`);
    }
  }
  console.log(array.join(","));
};

export const decodeLeaveRequestStatus = (status: LeaveRequestStatusEnum) => {
  switch (status) {
    case LeaveRequestStatusEnum.APPROVED:
      return {
        text: "Approved",
        color: StatusColorEnum.GREEN,
      };
    case LeaveRequestStatusEnum.DECLINED:
      return {
        text: "Declined",
        color: StatusColorEnum.RED,
      };
    default:
      return {
        text: "Pending",
        color: StatusColorEnum.YELLOW,
      };
  }
};

export function formatTimeHandler(time: string) {
  // Split the time string by ":" and take the first two parts
  const [hours, minutes] = time.split(":");
  return `${hours}:${minutes}`;
}

export function getMinAllowedDOB(year: number) {
  if (!year) {
    return moment().format("YYYY-MM-DD");
  }
  return moment().subtract(year, "year").format("YYYY-MM-DD");
}
