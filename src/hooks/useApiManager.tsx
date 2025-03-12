import React from "react";
import { PackageStatusEnum } from "interfaces";
import { useContextData } from "./index";
import { ApiUrl } from "constant";

function UseApiManager() {
  const {
    lists: packageNextCTA,
    getListHandler: getPackageCTAHandler,
    isLoading: isCTALoading,
  } = useContextData();
  const getNextPackageCTAHandler = (currentStatus: PackageStatusEnum) => {
    return getPackageCTAHandler(ApiUrl.package.get_nextCTA(currentStatus));
  };
  return {
    isCTALoading,
    packageNextCTA: packageNextCTA as string[],
    getNextPackageCTAHandler,
  };
}

export default UseApiManager;
