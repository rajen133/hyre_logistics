import React from "react";
import { PageTemplate, NavProfileContent, PageHelmet } from "components";

import { PageLinks } from "constant";

function MorePage() {
  return (
    <>
      <PageHelmet title="More" />
      <PageTemplate title={"More"} backLink={PageLinks.dashboard.list}>
        <NavProfileContent showMoreNavLink />
      </PageTemplate>
    </>
  );
}

export default MorePage;
