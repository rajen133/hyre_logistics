import React from "react";
import {
  CountryType,
  IDeliveryType,
  IPaginateData,
  PackageStatusEnum,
} from "interfaces";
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
  const {
    lists: courierCountry,
    getListHandler: getCourierCountry,
    isLoading: isCourierCountryLoading,
  } = useContextData();
  const {
    lists: deliveryTypes,
    getListHandler: getDeliveryType,
    isLoading: isDeliveryTypeLoading,
  } = useContextData();
  const getNextPackageCTAHandler = (packageId: string) => {
    return getPackageCTAHandler(ApiUrl.package.get_nextCTA(packageId));
  };
  const getDeliveryTypeHandler = (srcCountry: string, destCountry: string) => {
    return getDeliveryType(ApiUrl.package.get_deliveryType, {
      sourceCountry: srcCountry,
      destinationCountry: destCountry,
    });
  };
  const getCourierCountryHandler = () => {
    return getCourierCountry(ApiUrl.package.get_courierCountry, {});
  };
  return {
    isCTALoading,
    packageNextCTA: packageNextCTA as INextCTA[],
    isDeliveryTypeLoading,
    deliveryTypes: deliveryTypes as IPaginateData<IDeliveryType>,
    isCourierCountryLoading,
    courierCountry: courierCountry as Record<CountryType, CountryType[]>,
    getCourierCountryHandler,
    getNextPackageCTAHandler,
    getDeliveryTypeHandler,
  };
}

export default UseApiManager;
