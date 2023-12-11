import { StudentInterface } from "../interfaces";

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

export function capitalizeAfterSpace(str: string) {
  if (!str) return;
  return str
    ?.toLowerCase()
    .replaceAll("_", " ")
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
export function getStudentNameHandler(student: StudentInterface) {
  return `${student?.first_name || ""}${student?.middle_name || ""}${
    student?.last_name || ""
  }`;
}
