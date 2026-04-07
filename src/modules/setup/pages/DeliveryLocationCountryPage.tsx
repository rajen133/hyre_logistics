import React from "react";
import { DeliveryLocationTypeEnum } from "interfaces";
import { PageLinks } from "constant";
import { DeliveryLocationLevelTable } from "../components";

function DeliveryLocationCountryPage() {
  return (
    <DeliveryLocationLevelTable
      title="Countries"
      nodeType={DeliveryLocationTypeEnum.COUNTRY}
      backLink={PageLinks.dashboard.more}
      breadcrumb={[
        { name: "Home", path: PageLinks.dashboard.list },
        { name: "Service Zones", path: PageLinks.deliveryLocation.list },
        { name: "Countries" },
      ]}
    />
  );
}

export default DeliveryLocationCountryPage;
