import React, { useEffect, useRef, useState } from "react";
import { Api } from "services";
import { DeliveryLocationTypeEnum, IDeliveryLocation } from "interfaces";
import { PageLinks } from "constant";
import { DeliveryLocationLevelTable } from "../components";
import { useParams } from "react-router-dom";
import { ApiUrl } from "constant";
import { capitalizeFirstLetter } from "utils";

function DeliveryLocationSubZonePage() {
  const { getApi } = Api();
  const { countryId = "", regionId = "" } = useParams<{ countryId: string; regionId: string }>();
  const [region, setRegion] = useState<IDeliveryLocation | null>(null);
  const getApiRef = useRef(getApi);

  useEffect(() => {
    getApiRef.current = getApi;
  }, [getApi]);

  useEffect(() => {
    if (!regionId) return;
    void getApiRef
      .current(ApiUrl.deliveryLocation.get_details(regionId))
      .then((res) => {
        setRegion((res?.data as IDeliveryLocation) || null);
      })
      .catch(() => {
        setRegion(null);
      });
  }, [regionId]);

  const countryName = capitalizeFirstLetter(
    region?.resolvedHierarchy?.country?.country ||
      region?.resolvedHierarchy?.country?.name ||
      "Country"
  );

  return (
    <DeliveryLocationLevelTable
      title="Sub-zones"
      nodeType={DeliveryLocationTypeEnum.SUB_ZONE}
      parentID={regionId}
      backLink={PageLinks.deliveryLocation.regions(countryId)}
      breadcrumb={[
        { name: "Home", path: PageLinks.dashboard.list },
        { name: "Service Zones", path: PageLinks.deliveryLocation.list },
        { name: countryName, path: PageLinks.deliveryLocation.regions(countryId) },
        { name: region?.name || "Region" },
        { name: "Sub-zones" },
      ]}
    />
  );
}

export default DeliveryLocationSubZonePage;
