import React from "react";
import { PageTemplate } from "templates";
function DashboardPage() {
  return (
    <PageTemplate
      isFloatingLogButton
      title={"Dashboard"}
      breadcrumb={[
        {
          name: "Dashboard",
        },
      ]}
    >
      <div>Dashboard Page</div>
    </PageTemplate>
  );
}

export default DashboardPage;
