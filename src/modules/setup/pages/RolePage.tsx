import React, { useEffect, useMemo, useState } from "react";
import { PageTemplate, MySegmented } from "components";
import { PageLinks } from "constant";
import { useAuthorization, useQueryParams } from "hooks";
import { UserType } from "interfaces";
import { useSearchParams } from "react-router-dom";
import RoleManagementPanel from "modules/access-control/components/RoleManagementPanel";

type ServiceTab = UserType.HYRE | UserType.INTERNATIONAL_CARGO_VENDOR;

const getValidServiceTab = (value: string | null): ServiceTab =>
  value === UserType.INTERNATIONAL_CARGO_VENDOR
    ? UserType.INTERNATIONAL_CARGO_VENDOR
    : UserType.HYRE;

function RolePage() {
  const { getResponsiveBackLink } = useQueryParams();
  const { currentVendorId, isVendor } = useAuthorization();
  const [searchParams, setSearchParams] = useSearchParams();
  const [service, setService] = useState<ServiceTab>(
    getValidServiceTab(searchParams.get("service"))
  );

  useEffect(() => {
    const nextService = getValidServiceTab(searchParams.get("service"));
    if (nextService !== service) {
      setService(nextService);
    }
  }, [searchParams, service]);

  const handleServiceChange = (nextValue: ServiceTab) => {
    setService(nextValue);
    const nextSearchParams = new URLSearchParams(searchParams);
    nextSearchParams.set("service", nextValue);
    setSearchParams(nextSearchParams, { replace: true });
  };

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
        !isVendor ? (
          <div className="flex flex-col gap-3">
            <MySegmented
              activeTab={service}
              setActiveTab={(nextValue) => handleServiceChange(nextValue as ServiceTab)}
              tabs={[
                { key: UserType.HYRE, label: "Hyre" },
                { key: UserType.INTERNATIONAL_CARGO_VENDOR, label: "International Vendors" },
              ]}
            />
            <div className="text-sm text-gray-500">{helperText}</div>
          </div>
        ) : undefined
      }
    >
      {isVendor ? (
        <RoleManagementPanel
          service={UserType.INTERNATIONAL_CARGO_VENDOR}
          scope="vendor"
          vendorId={currentVendorId}
          emptyMessage="No vendor roles found for this workspace."
        />
      ) : service === UserType.HYRE ? (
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
