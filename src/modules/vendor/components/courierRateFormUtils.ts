import { IVendor } from "interfaces";

export const sortVendorsByName = (vendors: IVendor[] = []) => {
  return [...vendors].sort((a, b) => {
    const aName = (a?.legalName || a?.name || "").toString();
    const bName = (b?.legalName || b?.name || "").toString();
    return aName.localeCompare(bName, undefined, { sensitivity: "base" });
  });
};
