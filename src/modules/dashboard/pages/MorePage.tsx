import React from "react";
import { PageTemplate } from "components";

import { PageLinks } from "constant";

import { NavProfileContent } from "contents";

function MorePage() {
  return (
    <PageTemplate title={"More"} backLink={PageLinks.dashboard.list}>
      <NavProfileContent showMoreNavLink />
    </PageTemplate>
  );
}

export default MorePage;
