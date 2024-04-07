import {
  BillDiscountTypeEnum,
  BookStatusEnum,
  FeeCategoryInterface,
  IconTypeEnum,
  InvoiceInterface,
  SelectOptionInterface,
  TargetEnum,
} from "interfaces";
import { getIconHelper } from "./index";
import { EXCEL_EXTENSION, IMAGE_EXTENSION, PDF_EXTENSION } from "configs";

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
  first_name: string;
  middle_name: string;
  last_name: string;
}) {
  return `${student?.first_name || ""} ${student?.middle_name || ""} ${
    student?.last_name || ""
  }`;
}

export function validateDateHandler(
  dateInput,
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
  let result = data.filter((e) => {
    let isFound = (() => {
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
    return isFound;
  });
  return result;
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
    default:
      return "Unknown";
  }
};

export const decodeBookStatusHandler = (status: BookStatusEnum) => {
  let label: string, color: string, bgColor: string;
  switch (status) {
    case BookStatusEnum.ISSUED:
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
  mode = BillDiscountTypeEnum.AMOUNT,
}: {
  total?: number;
  discount: number;
  sub_total?: number;
  mode?: BillDiscountTypeEnum;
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

  if (mode === BillDiscountTypeEnum.AMOUNT) {
    if (sub_total) {
      temp_total_amount = sub_total - discount;
    } else if (total) {
      temp_sub_total_amount = total + discount;
    }
    temp_discount_percentage =
      ((temp_sub_total_amount - temp_total_amount) / temp_sub_total_amount) *
      100;
  } else if (mode === BillDiscountTypeEnum.PERCENTAGE) {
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

export const getInvoiceAmountSummary = (
  invoice: InvoiceInterface,
  feeCategoryOptionsObject: { [id: string]: FeeCategoryInterface },
) => {
  const sub_total_amount = (() => {
    let taxable = 0,
      non_taxable = 0;
    invoice?.invoice?.fees &&
      Object.values(invoice?.invoice?.fees)?.forEach((e) => {
        if (feeCategoryOptionsObject?.[e?.fee_category_id]?.is_taxable) {
          taxable += e?.amount;
        } else {
          non_taxable += e?.amount;
        }
      });

    return {
      taxable,
      non_taxable,
    };
  })();
  const discount_amount = (() => {
    let taxable = 0,
      non_taxable = 0;
    invoice?.invoice?.discount &&
      Object.values(invoice?.invoice?.discount)?.forEach((e) => {
        if (feeCategoryOptionsObject?.[e?.fee_category_id]?.is_taxable) {
          taxable += e?.amount;
        } else {
          non_taxable += e?.amount;
        }
      });

    return {
      taxable,
      non_taxable,
    };
  })();
  const discountedAmount = (() => {
    return {
      taxable: sub_total_amount?.taxable - discount_amount?.taxable || 0,
      non_taxable:
        sub_total_amount?.non_taxable - discount_amount?.non_taxable || 0,
    };
  })();
  const taxAmount = discountedAmount?.taxable * 0.01; // 1% tax
  const totalAmount = (() => {
    return (
      discountedAmount?.non_taxable + (discountedAmount?.taxable + taxAmount)
    );
  })();

  return {
    sub_total_amount: {
      taxable: sub_total_amount?.taxable,
      non_taxable: sub_total_amount?.non_taxable,
    },
    discount_amount: {
      taxable: discount_amount?.taxable,
      non_taxable: discount_amount?.non_taxable,
    },
    discounted_amount: {
      taxable: discountedAmount?.taxable,
      non_taxable: discountedAmount?.non_taxable,
    },
    tax_amount: taxAmount,
    total_amount: {
      taxable: discountedAmount?.taxable + taxAmount,
      non_taxable: discountedAmount?.non_taxable,
      amount: totalAmount,
    },
  };
};
