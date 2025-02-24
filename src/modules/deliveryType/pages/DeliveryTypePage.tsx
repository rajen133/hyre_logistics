import React from "react";
import { PageTemplate } from "components";
import { PageLinks } from "constant";

function DeliveryTypePage() {
  return (
    <PageTemplate
      breadcrumb={[
        {
          path: PageLinks.dashboard.list,
          name: "Home",
        },
      ]}
      backLink={PageLinks.dashboard.list}
      title={"Delivery Type"}
    >
      <div>Hi from delivery page</div>
    </PageTemplate>
  );
}

export default DeliveryTypePage;
