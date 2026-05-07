import React, { useContext, useEffect, useMemo, useState } from "react";
import { Input, Tooltip } from "antd";
import {
  MyButton,
  MyConfirm,
  MyMoreOption,
  MyModal,
  MyTable,
  PageTemplate,
  UserProfileCard,
} from "components";
import { PageLinks } from "constant";
import {
  AccessPolicyEnum,
  AppIconType,
  ITableColumns,
  IVendor,
  QueryNames,
  UserType,
  VendorUserTypeEnum,
} from "interfaces";
import { VendorContext } from "context";
import { useAuthorization, usePaginationQuery, useQueryParams, useSearchQuery } from "hooks";
import { useNavigate } from "react-router-dom";
import { APP_DOMAIN_SUFFIX } from "configs";
import { PAGE_SIZE_OPTIONS } from "constant";

function VendorPage() {
  const SLUG_REGEX = /^[a-z][a-z0-9-]{2,9}$/;
  const { isLoading, lists, getListHandler, toggleVisibility, deleteHandler, updateDomainHandler } =
    useContext(VendorContext);
  const navigate = useNavigate();
  const { canAccessRequirement } = useAuthorization();
  const { page, pageSize, handlePaginationChange, resetPagination } = usePaginationQuery({
    pageSizeOptions: PAGE_SIZE_OPTIONS,
  });
  const { getResponsiveBackLink, goToWithReturnUrl, isActiveList } = useQueryParams();
  const { searchValue, setSearchValue, updateSearch } = useSearchQuery({
    paramKey: QueryNames.SEARCH,
    onSearchChange: (value) => {
      resetPagination();
      fetchHandler(1, value);
    },
  });
  const [domainVendor, setDomainVendor] = useState<IVendor | null>(null);
  const [domainSlug, setDomainSlug] = useState("");
  const canCreateVendor = canAccessRequirement(AccessPolicyEnum.CREATE_VENDOR);
  const canReadVendorDetail = canAccessRequirement(AccessPolicyEnum.READ_VENDOR_DETAIL);
  const canUpdateVendor = canAccessRequirement(AccessPolicyEnum.UPDATE_VENDOR);
  const canDeleteVendor = canAccessRequirement(AccessPolicyEnum.DELETE_VENDOR);
  const canToggleVendor = canAccessRequirement(AccessPolicyEnum.TOGGLE_VENDOR_ACTIVE);
  const canManageVendorDomain = canAccessRequirement(AccessPolicyEnum.MANAGE_VENDOR_DOMAIN);

  const loginLinkPreview = useMemo(() => {
    const slug = domainSlug.trim().toLowerCase();
    return SLUG_REGEX.test(slug) ? `https://${slug}${APP_DOMAIN_SUFFIX}` : "";
  }, [domainSlug]);

  const isDomainSlugValid = useMemo(() => {
    return SLUG_REGEX.test(domainSlug.trim().toLowerCase());
  }, [domainSlug]);

  const getServiceAreaDisplay = (vendor: IVendor) => {
    const subZoneName = vendor?.resolvedServiceAreaHierarchy?.subZone?.name || "-";
    const regionName = vendor?.resolvedServiceAreaHierarchy?.region?.name;
    const countryName = vendor?.resolvedServiceAreaHierarchy?.country?.country;
    const fullPath = [subZoneName, regionName, countryName].filter(Boolean).join(" / ");

    return {
      shortLabel: subZoneName,
      fullLabel: fullPath || subZoneName,
    };
  };

  const minimalTooltipProps = {
    color: "#101828",
    overlayInnerStyle: {
      fontSize: 12,
      lineHeight: 1.4,
      padding: "4px 8px",
      minHeight: "unset",
      borderRadius: 6,
      maxWidth: 320,
    },
  } as const;
  const fetchHandler = async (
    page = 1,
    search = searchValue,
    status = isActiveList,
    nextPageSize: number = pageSize
  ) => {
    console.log("Fetch status: ", status);
    await getListHandler({
      toggleStatus: status ? "on" : "off",
      search: search || undefined,
      page,
      pageSize: nextPageSize,
      havePagination: true,
    });
  };
  useEffect(() => {
    (async () => {
      await fetchHandler(page, searchValue, isActiveList, pageSize);
    })();
  }, [isActiveList, page, pageSize]);

  const TableColumns: ITableColumns<IVendor>[] = [
    {
      title: "Name",
      render: (value, record) => {
        return (
          <UserProfileCard
            profile={record?.logo || record?.displayPicture}
            name={{ first: record?.name }}
          />
        );
      },
    },
    {
      title: "Email",
      dataIndex: "primaryEmail",
      render: (value) => {
        const email = value || "-";
        if (email === "-") return "-";

        return (
          <Tooltip {...minimalTooltipProps} title={email}>
            <span className="inline-block max-w-[220px] truncate">{email}</span>
          </Tooltip>
        );
      },
    },
    {
      title: "Vendor ID",
      dataIndex: "vendorID",
      render: (value, record) => {
        return record?.vendorID || "N/A";
      },
    },
    {
      title: "Zone",
      render: (value, record) => {
        const serviceArea = getServiceAreaDisplay(record);
        if (serviceArea.shortLabel === "-") {
          return "-";
        }

        return (
          <Tooltip {...minimalTooltipProps} title={serviceArea.fullLabel}>
            <span className="inline-block max-w-[180px] truncate">{serviceArea.shortLabel}</span>
          </Tooltip>
        );
      },
    },
    {
      title: "Type",
      dataIndex: "vendorType",
      render: (value, record) => {
        return record?.vendorType === VendorUserTypeEnum.INTERNATIONAL_CARGO_VENDOR
          ? "International Vendor"
          : "Domestic Vendor";
      },
    },
    {
      title: "Domain",
      dataIndex: "slug",
      render: (value, record) => {
        if (!record?.slug) return "N/A";
        const link = `https://${record.slug}${APP_DOMAIN_SUFFIX}`;
        return (
          <div className="flex items-center gap-1.5">
            <span>{record.slug}</span>
            {canManageVendorDomain ? (
              <button
                type="button"
                title="Open vendor login"
                onClick={() => window.open(link, "_blank", "noopener,noreferrer")}
                className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
              >
                ↗
              </button>
            ) : null}
          </div>
        );
      },
    },
    {
      title: "Featured",
      render: (value, record) => {
        return record?.isFeatured ? "Featured" : "Non-featured";
      },
    },
    {
      title: "More",
      render: (value, record) => {
        const items = [
          canReadVendorDetail
            ? {
                label: "View",
                onClick: () => {
                  goToWithReturnUrl(
                    PageLinks.dashboard.userProfile(
                      UserType.INTERNATIONAL_CARGO_VENDOR,
                      record?._id
                    )
                  );
                },
              }
            : null,
          canToggleVendor
            ? {
                label: record?.isActive ? "Inactive" : "Active",
                onClick: async () => {
                  await toggleVisibility(record?._id, record?.isActive ? "off" : "on", {
                    onSuccess: async () => {
                      await fetchHandler(1, searchValue, isActiveList);
                    },
                  });
                },
              }
            : null,
          canUpdateVendor
            ? {
                label: "Edit",
                onClick: () => {
                  navigate(PageLinks.vendor.edit(record?._id));
                },
              }
            : null,
          canManageVendorDomain
            ? {
                label: "Manage Domain",
                onClick: () => {
                  setDomainVendor(record);
                  setDomainSlug(record?.slug || "");
                },
              }
            : null,
          canDeleteVendor
            ? {
                label: "Delete",
                onClick: async () => {
                  MyConfirm({
                    title: "Delete vendor?",
                    content: "This action cannot be undone.",
                    okText: "Delete",
                    cancelText: "Cancel",
                    okButtonProps: { danger: true },
                    cancelButtonProps: { type: "default" },
                    onOk: async () => {
                      await deleteHandler(record?._id, {
                        onSuccess: async () => {
                          await fetchHandler(1, searchValue, isActiveList);
                        },
                      });
                    },
                  });
                },
              }
            : null,
        ].filter(Boolean) as { label: React.ReactNode; onClick: () => any }[];

        if (!items.length) {
          return <span className="text-sm text-gray-400">No access</span>;
        }

        return <MyMoreOption items={items} />;
      },
    },
  ];

  // const filteredData = lists?.docs?.filter((vendor) =>
  //   isActiveList ? vendor.isActive === true : vendor.isActive === false
  // );

  return (
    <PageTemplate
      haveActiveInactiveSwitch
      backLink={getResponsiveBackLink()}
      title={"Vendor"}
      titleRightChildren={
        <div className="flex items-center gap-3">
          <Input.Search
            value={searchValue}
            allowClear
            placeholder="Search vendor"
            onChange={(e) => {
              const value = e.target.value;
              setSearchValue(value);
              if (!value) {
                updateSearch("");
              }
            }}
            onSearch={async (value) => {
              updateSearch(value);
            }}
          />
          {canCreateVendor ? (
            <MyButton
              variant={"outlined"}
              name={"Add"}
              size={"middle"}
              onClick={() => navigate(PageLinks.vendor.create)}
              iconType={AppIconType.ADD}
            />
          ) : null}
        </div>
      }
    >
      <div className="h-full min-h-0 flex flex-col">
        <MyTable
          showSerialNumber
          pagination={{
            currentPage: page,
            totalDocs: lists?.totalDocs,
            pageSize,
            onChange: (page, nextPageSize) => {
              handlePaginationChange(page, nextPageSize);
            },
          }}
          onRowClickHandler={(data) => {
            // goToWithReturnUrl(
            //   PageLinks.dashboard.userProfile(
            //     UserType.INTERNATIONAL_CARGO_VENDOR,
            //     data?._id,
            //   ),
            // );
          }}
          isLoading={isLoading}
          columns={TableColumns}
          data={lists?.docs}
        />
      </div>
      {domainVendor && canManageVendorDomain ? (
        <MyModal
          width={560}
          onCancel={() => {
            setDomainVendor(null);
            setDomainSlug("");
          }}
          title={
            <div className="text-lg font-semibold text-gray-900">
              Manage Domain · {domainVendor?.name}
            </div>
          }
        >
          <div className="flex flex-col gap-4 py-1">
            <div className="text-sm text-gray-600">
              Update the vendor subdomain and share the link with your team.
            </div>
            <div className="flex flex-col gap-2">
              <div className="text-sm font-medium text-gray-700">
                Record name <span className="text-red-500">*</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  value={domainSlug}
                  onChange={(event) => setDomainSlug(event.target.value.toLowerCase())}
                  placeholder="subdomain"
                  className="w-full h-[40px] rounded-md border border-gray-300 px-3 text-sm outline-none focus:border-blue-500"
                />
                <span className="text-sm text-gray-700 whitespace-nowrap">{APP_DOMAIN_SUFFIX}</span>
              </div>
              <div className="text-xs text-gray-500">
                Must start with a letter and may include lowercase letters, numbers, and hyphen
                (3-10 chars).
              </div>
            </div>
            <div className="flex items-center justify-between rounded-md border border-gray-200 bg-gray-50 px-3 py-2">
              <span className="text-sm text-gray-700 truncate">{loginLinkPreview || "—"}</span>
              <button
                type="button"
                onClick={() => {
                  if (!loginLinkPreview) return;
                  window.open(loginLinkPreview, "_blank", "noopener,noreferrer");
                }}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium whitespace-nowrap"
                disabled={!isDomainSlugValid}
              >
                Open ↗
              </button>
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <MyButton
                variant="outlined"
                name="Cancel"
                onClick={() => {
                  setDomainVendor(null);
                  setDomainSlug("");
                }}
              />
              <MyButton
                name="Save Domain"
                disabled={!isDomainSlugValid}
                onClick={async () => {
                  await updateDomainHandler(domainVendor._id, domainSlug, {
                    onSuccess: async () => {
                      setDomainVendor(null);
                      setDomainSlug("");
                      await fetchHandler(1, searchValue, isActiveList);
                    },
                  });
                }}
              />
            </div>
          </div>
        </MyModal>
      ) : null}
    </PageTemplate>
  );
}

export default VendorPage;
