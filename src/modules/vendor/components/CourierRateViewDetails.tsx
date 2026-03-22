import React, { useContext, useMemo } from "react";
import { MyVirtualizeTable } from "components";
import { OptionContext } from "context";
import { ICountryShippingRateForm, ICourierDeliveryRateForm, ICourierRateForm } from "../interface";
import { CourierRateType } from "interfaces";
import { useFormikContext } from "formik";
import ReadOnlyField from "./ReadOnlyField";
import RestrictedItemsDrawerTrigger from "./RestrictedItemsDrawerTrigger";

type CourierRateViewDetailsProps = {
  countryIndex: string;
  deliveryTypeIndex: string;
};

const CourierRateViewDetails = ({
  countryIndex,
  deliveryTypeIndex,
}: CourierRateViewDetailsProps) => {
  const { values } = useFormikContext<ICourierRateForm>();
  const {
    options: { carriers },
    optionObject: { deliveryTypeObject, restrictedGroupObject },
  } = useContext(OptionContext);
  const selectedCountryDetail = useMemo(() => {
    return values?.country?.[countryIndex] as ICountryShippingRateForm;
  }, [values?.country, countryIndex]);
  const selectedDeliveryDetail = useMemo(() => {
    return selectedCountryDetail?.delivery?.[deliveryTypeIndex] as ICourierDeliveryRateForm;
  }, [selectedCountryDetail, deliveryTypeIndex]);
  const carrierName = useMemo(() => {
    return carriers?.find((carrier) => carrier?._id === selectedDeliveryDetail?.carrierId)?.name;
  }, [carriers, selectedDeliveryDetail?.carrierId]);
  const deliveryTypeName = deliveryTypeObject?.[selectedDeliveryDetail?.deliveryType]?.name || "-";
  const rateSlab = selectedDeliveryDetail?.rateSlab || [];
  const restrictedGroupNames = useMemo(() => {
    const ids = selectedDeliveryDetail?.restrictedGroupIds || [];
    if (!ids?.length) return "-";
    return ids
      .map((groupId) => restrictedGroupObject?.[groupId]?.name || groupId)
      .filter(Boolean)
      .join(", ");
  }, [restrictedGroupObject, selectedDeliveryDetail?.restrictedGroupIds]);
  const restrictedGroupIds = Array.isArray(selectedDeliveryDetail?.restrictedGroupIds)
    ? selectedDeliveryDetail.restrictedGroupIds.filter(Boolean)
    : [];

  return (
    <div className="flex flex-col gap-8 h-full overflow-scroll">
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/*<ReadOnlyField label="Delivery type" value={deliveryTypeName} />*/}
        <ReadOnlyField label="Carrier" value={carrierName || "-"} />
        <ReadOnlyField label="Handling Charge" value={selectedDeliveryDetail?.baseCharge ?? "-"} />
        <ReadOnlyField
          label="Base commission charge"
          value={selectedDeliveryDetail?.baseChargeCommission ?? "-"}
        />
        <ReadOnlyField
          label="Estimated Delivery Time (days)"
          value={
            selectedDeliveryDetail?.estimatedDeliveryTimeMin !== undefined ||
            selectedDeliveryDetail?.estimatedDeliveryTimeMax !== undefined
              ? `${selectedDeliveryDetail?.estimatedDeliveryTimeMin ?? "-"} - ${
                  selectedDeliveryDetail?.estimatedDeliveryTimeMax ?? "-"
                }`
              : "-"
          }
        />
        <ReadOnlyField
          label="Max. weight per package (KG)"
          value={selectedDeliveryDetail?.perPackageMaxWeight ?? "-"}
        />
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-sm font-sans mb-1">Restricted Groups</span>
            <RestrictedItemsDrawerTrigger
              groupIds={restrictedGroupIds}
              groupObject={restrictedGroupObject}
            />
          </div>
          <div className="px-3 py-2 rounded-md border bg-gray-50 text-gray-800">
            {restrictedGroupNames}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 h-full overflow-scroll hide-scrollbar">
        <span className="text-[1rem] font-bold">Rate Slab</span>
        <div className="h-[40vh] overflow-scroll">
          <MyVirtualizeTable
            data={rateSlab}
            headers={[
              "S.N",
              "Min. KG.",
              "Max. KG.",
              "Charge (Rs.)",
              "Commission (Rs.)",
              "Rate Type",
              "Handling Free?",
            ]}
            tableRows={(index) => {
              const row = rateSlab?.[index];
              return (
                <>
                  <td className={"p-2"}>{index + 1}.</td>
                  <td className={"p-2"}>{row?.minKG ?? "-"}</td>
                  <td className={"p-2"}>{row?.maxKG ?? "-"}</td>
                  <td className={"p-2"}>{row?.charge ?? "-"}</td>
                  <td className={"p-2"}>{row?.commission ?? "-"}</td>
                  <td className={"p-2"}>
                    {row?.rateType === CourierRateType.PER_KG ? "Per. KG." : "Flat"}
                  </td>
                  <td className={"p-2"}>{row?.freeHandlingCharge ? "Yes" : "No"}</td>
                </>
              );
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CourierRateViewDetails;
