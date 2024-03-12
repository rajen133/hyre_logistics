import * as yup from "yup";
import {
  BookStatusEnum,
  TargetEnum,
  GradeGroupFieldInterface,
  SelectOptionInterface,
} from "interfaces";

export function getImageFileDetails(filename: string) {
  const imageExtensions = [
    ".jpg",
    ".jpeg",
    ".png",
    ".gif",
    ".bmp",
    ".tiff",
    ".webp",
  ];
  if (!filename) {
    return { isImage: false, extension: "", name: "" };
  }
  const fileExtension = filename.split(".").pop().toLowerCase();
  let decode = filename?.split("/");
  let name = decode[decode?.length - 1];

  return {
    isImage: imageExtensions?.includes("." + fileExtension),
    extension: fileExtension,
    name,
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

export function commaSeparator(number) {
  if (!number) return number;
  return new Intl.NumberFormat("en-IN").format(number);
}
export function capitalizeAfterSpace(str: string) {
  if (!str) return;
  return str
    ?.toLowerCase()
    .replaceAll("_", " ")
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
export function getFullNameHandler(student: {
  first_name;
  middle_name;
  last_name;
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
  let label, color, bgColor;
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
