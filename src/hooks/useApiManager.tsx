import React from "react";
import { PackageStatusEnum } from "interfaces";
import { useContextData } from "./index";
import { ApiUrl } from "constant";

interface INextCTA {
  description: string;
  label: string;
  order: number;
  status: PackageStatusEnum;
}
function UseApiManager() {
  const {
    lists: packageNextCTA,
    getListHandler: getPackageCTAHandler,
    isLoading: isCTALoading,
  } = useContextData();
  const getNextPackageCTAHandler = (packageId: string) => {
    return getPackageCTAHandler(ApiUrl.package.get_nextCTA(packageId));
  };
  return {
    isCTALoading,
    packageNextCTA: packageNextCTA as INextCTA[],
    getNextPackageCTAHandler,
  };
}

export default UseApiManager;
