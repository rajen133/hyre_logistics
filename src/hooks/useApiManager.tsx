import { useCallback } from "react";
import {
  CountryType,
  IDeliveryType,
  IOrderCourierRateOption,
  IPaginateData,
  IRating,
  IWallet,
  PackageStatusEnum,
} from "interfaces";
import useContextData from "./useContextData";
import { ApiUrl } from "constant";
import { Api } from "services";

interface INextCTA {
  description: string;
  label: string;
  order: number;
  status: PackageStatusEnum;
}
interface IPackageRating {
  customer: IRating;
  vendor: IRating;
}

function UseApiManager() {
  const { deleteApi, getApi, postApi } = Api();
  const {
    lists: packageNextCTA,
    getListHandler: getPackageCTAHandler,
    isLoading: isCTALoading,
  } = useContextData();
  const {
    details: ratingDetails,
    getDetailsHandler: getRatingDetails,
    isLoading: isRatingLoading,
  } = useContextData();
  const {
    details: customerWalletDetails,
    getDetailsHandler: getCustomerWalletDetails,
    isDetailsLoading: isCustomerWalletDetailsLoading,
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
  const {
    lists: eligibleCourierRates,
    getListHandler: getEligibleCourierRates,
    isLoading: isEligibleCourierRatesLoading,
  } = useContextData();
  const getNextPackageCTAHandler = useCallback(
    (packageId: string) => {
      return getPackageCTAHandler(ApiUrl.package.get_nextCTA(packageId));
    },
    [getPackageCTAHandler]
  );
  const getRatingDetailsHandler = useCallback(
    (activityID: string) => {
      return getRatingDetails(ApiUrl.rating.get_ratingDetails(activityID));
    },
    [getRatingDetails]
  );
  const getDeliveryTypeHandler = useCallback(
    (srcCountry: string, destCountry: string, options?: { isFIT?: boolean }) => {
      const endpoint = options?.isFIT
        ? ApiUrl.deliveryType.get_fitLists
        : ApiUrl.package.get_deliveryType;

      return getDeliveryType(endpoint, {
        sourceCountry: srcCountry,
        destinationCountry: destCountry,
      });
    },
    [getDeliveryType]
  );
  const getCourierCountryHandler = useCallback(() => {
    return getCourierCountry(ApiUrl.package.get_courierCountry, {});
  }, [getCourierCountry]);
  const getEligibleCourierRatesHandler = useCallback(
    (query: {
      vendor?: string;
      sourceCountry: string;
      destinationCountry: string;
      weight: number;
      totalPackages?: number;
    }) => {
      return getEligibleCourierRates(ApiUrl.package.get_eligibleCourierRates, query);
    },
    [getEligibleCourierRates]
  );

  const uploadToPresigned = async (presign: any, file: File) => {
    const formData = new FormData();
    Object.entries(presign?.uploadFields || {}).forEach(([key, value]) => {
      formData.append(key, value as string);
    });
    formData.append("file", file);
    const response = await fetch(presign?.uploadUrl, {
      method: "POST",
      body: formData,
      mode: "no-cors",
    });
    if (!response || (response.type !== "opaque" && !response.ok)) {
      throw new Error("Failed to upload file.");
    }
  };

  const uploadFileHandler = async (file: File, purpose = "GENERAL") => {
    try {
      const presign: any = await postApi(ApiUrl.file.presign_upload, {
        purpose,
        mimeType: file?.type || "application/octet-stream",
        size: file?.size,
        originalName: file?.name,
      });
      await uploadToPresigned(presign?.data, file);
      return presign?.data?.key || "";
    } catch (err) {
      throw new Error("Error on uploading file");
    }
  };

  const deleteFileHandler = async (name: string) => {
    try {
      if (!name || name.startsWith("s3://") || name.includes("/")) return;
      await deleteApi(ApiUrl.file.delete_file(name));
    } catch (err) {}
  };

  const getCustomerWalletDetailsHandler = async (ownerId: string, ownerType: any) => {
    return await getCustomerWalletDetails(ApiUrl.wallet.get_my, {
      ownerID: ownerId,
      ownerType: ownerType,
    });
  };

  const getFilesHandler = useCallback(
    async (path: string[]) => {
      try {
        const tempPath = path?.filter((e) => e);
        const res: any = await Promise.all(
          tempPath?.map(async (e) => {
            const presigned: any = await getApi(ApiUrl.file.fetch_app, { key: e });
            return presigned?.data?.url || "";
          })
        );
        return res?.filter((e: any) => Boolean(e));
      } catch (err) {
        throw err;
      }
    },
    [getApi]
  );

  return {
    isCTALoading,
    packageNextCTA: packageNextCTA as INextCTA[],
    isDeliveryTypeLoading,
    deliveryTypes: deliveryTypes as IPaginateData<IDeliveryType>,
    isEligibleCourierRatesLoading,
    eligibleCourierRates: (eligibleCourierRates || []) as IOrderCourierRateOption[],
    isCourierCountryLoading,
    courierCountry: courierCountry as Record<CountryType, CountryType[]>,
    customerWalletDetails: customerWalletDetails as IWallet,
    ratingDetails: ratingDetails as IPackageRating,
    isCustomerWalletDetailsLoading,
    isRatingLoading,
    getCustomerWalletDetailsHandler,
    getRatingDetailsHandler,
    getCourierCountryHandler,
    getEligibleCourierRatesHandler,
    getNextPackageCTAHandler,
    getDeliveryTypeHandler,
    uploadFileHandler,
    deleteFileHandler,
    getFilesHandler,
  };
}

export default UseApiManager;
