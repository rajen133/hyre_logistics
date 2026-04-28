import React, { useEffect, useRef, useState } from "react";
import { Api } from "services";
import { DeliveryLocationTypeEnum, IDeliveryLocation } from "interfaces";
import { PageLinks } from "constant";
import { DeliveryLocationLevelTable } from "../components";
import { useParams } from "react-router-dom";
import { ApiUrl } from "constant";

function DeliveryLocationRegionPage() {
  const { getApi } = Api();
  const { countryId = "" } = useParams<{ countryId: string }>();
  const [country, setCountry] = useState<IDeliveryLocation | null>(null);
  const getApiRef = useRef(getApi);

  useEffect(() => {
    getApiRef.current = getApi;
  }, [getApi]);

  useEffect(() => {
    if (!countryId) return;
    void getApiRef
      .current(ApiUrl.deliveryLocation.get_details(countryId))
      .then((res) => {
        setCountry((res?.data as IDeliveryLocation) || null);
      })
      .catch(() => {
        setCountry(null);
      });
  }, [countryId]);

  return (
    <DeliveryLocationLevelTable
      title="Regions"
      nodeType={DeliveryLocationTypeEnum.REGION}
      parentID={countryId}
      backLink={PageLinks.deliveryLocation.list}
      breadcrumb={[
        { name: "Home", path: PageLinks.dashboard.list },
        { name: "Service Zones", path: PageLinks.deliveryLocation.list },
        { name: country?.name || "Country" },
        { name: "Regions" },
      ]}
    />
  );
}

export default DeliveryLocationRegionPage;
