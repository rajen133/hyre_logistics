import React, { useMemo, useState } from "react";
import { PageTemplate, MySegmented } from "components";
import { PageLinks } from "constant";
import { useQueryParams } from "hooks";
import { UserType } from "interfaces";
import RoleManagementPanel from "modules/access-control/components/RoleManagementPanel";

type ServiceTab = UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR;

function RolePage() {
  const { getResponsiveBackLink } = useQueryParams();
  const [service, setService] = useState<ServiceTab>(UserType.INTERNATIONAL_CARGO_VENDOR);

  const helperText = useMemo(() => {
    if (service === UserType.HYRE) {
      return "Create and manage Hyre roles here, then assign them while creating or editing Hyre users.";
    }
    return "Manage Hyre-controlled vendor templates here, publish them for new vendors, or let vendor workspaces import them when creating vendor roles.";
  }, [service]);

  return (
    <PageTemplate
      backLink={getResponsiveBackLink() || PageLinks.dashboard.more}
      title="Roles & Permissions"
      titleInlineChildren={
        <div className="flex flex-col gap-3">
          <MySegmented
            activeTab={service}
            setActiveTab={(nextValue) => setService(nextValue)}
            tabs={[
              { key: UserType.HYRE, label: "Hyre" },
              { key: UserType.INTERNATIONAL_CARGO_VENDOR, label: "International Vendors" },
            ]}
          />
          <div className="text-sm text-gray-500">{helperText}</div>
        </div>
      }
    >
      {service === UserType.HYRE ? (
        <RoleManagementPanel
          service={UserType.HYRE}
          scope="hyre"
          emptyMessage="No Hyre roles available."
        />
      ) : (
        <RoleManagementPanel
          service={UserType.INTERNATIONAL_CARGO_VENDOR}
          scope="template"
          emptyMessage="No vendor role templates found."
        />
      )}
    </PageTemplate>
  );
}

export default RolePage;
