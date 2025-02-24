import React from "react";
import { PageTemplate } from "components";
import { PageLinks } from "constant";

function KYCPage() {
  return (
    <PageTemplate
      breadcrumb={[
        {
          path: PageLinks.dashboard.list,
          name: "Home",
        },
      ]}
      backLink={PageLinks.dashboard.list}
      title={"KYC"}
    >
      <div>Hi from page</div>
    </PageTemplate>
  );
}

export default KYCPage;
