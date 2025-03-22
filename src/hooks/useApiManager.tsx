import {
  CountryType,
  IDeliveryType,
  IPaginateData,
  PackageStatusEnum,
} from "interfaces";
import { useContextData } from "./index";
import { ApiUrl } from "constant";
import { Api } from "services";

interface INextCTA {
  description: string;
  label: string;
  order: number;
  status: PackageStatusEnum;
}
function UseApiManager() {
  const { postFormApi, getBlobResApi } = Api();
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
  const uploadFileHandler = async (payload: any) => {
    try {
      const res: any = await postFormApi(ApiUrl.file.post_upload, payload);
      console.log(res);
      return res?.name;
    } catch (err) {
      throw new Error("Error on uploading file");
    }
  };
  const getFilesHandler = async (path: string[]) => {
    try {
      let tempPath = path?.filter((e) => e);
      const res: any = await Promise.all(
        tempPath?.map((e) => getBlobResApi(ApiUrl.file.get_file(e))),
      );
      return res;
    } catch (err) {
      return [];
    }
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
    uploadFileHandler,
    getFilesHandler,
  };
}

export default UseApiManager;
