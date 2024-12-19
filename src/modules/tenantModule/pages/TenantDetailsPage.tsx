import React, { useContext, useEffect } from "react";

import { useParams } from "react-router-dom";

import { PageLinks } from "routes";
import { AppContext, OptionContext } from "context";
import { PageTemplate } from "templates";
import {
  DocumentViewCard,
  FormWrapperComponent,
  NameValueComponent,
} from "components";
import { ParamsStringEnum } from "interfaces";

import { TenantContext } from "../context";

function TenantDetailsPage() {
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const {
    handlers: { setLoadingState },
  } = useContext(AppContext);
  const {
    optionObjects: {
      districtOptionsObject,
      provinceOptionsObject,
      localLevelOptionsObject,
    },
  } = useContext(OptionContext);

  const {
    details,
    isDetailsLoading,
    handlers: { getDetailsHandler },
  } = useContext(TenantContext);

  useEffect(() => {
    (async () => {
      if (editID) {
        setLoadingState(true);
        await getDetailsHandler(editID);
        setLoadingState(false);
      }
    })();
  }, [editID]);
  return (
    <PageTemplate
      title={"Tenant Details"}
      haveBackPath={{
        path: PageLinks.tenant.list,
        name: "Back",
      }}
    >
      <div className={"flex flex-col gap-5"}>
        <div className={"grid grid-cols-2 gap-10 items-start"}>
          <div className={"flex flex-col gap-5"}>
            <NameValueComponent
              isLoading={isDetailsLoading}
              name={"Name"}
              value={details?.name}
            />
            <NameValueComponent
              isLoading={isDetailsLoading}
              name={"Email"}
              value={details?.email}
            />
          </div>
          <div>
            {details?.logo && (
              <DocumentViewCard filePath={details?.logo} isImageView />
            )}
          </div>
        </div>
        <div className={"grid grid-cols-2 gap-5 items-start"}>
          <NameValueComponent
            isLoading={isDetailsLoading}
            name={"Contact"}
            value={details?.contact_number}
          />{" "}
          <NameValueComponent
            isLoading={isDetailsLoading}
            name={"Tenant Number"}
            value={details?.number}
          />
        </div>{" "}
        <FormWrapperComponent title={"Address"}>
          <div className={"grid grid-cols-3 gap-5 items-start"}>
            <NameValueComponent
              isLoading={isDetailsLoading}
              name={"Province"}
              value={provinceOptionsObject?.[details?.province_id]?.name || "-"}
            />{" "}
            <NameValueComponent
              isLoading={isDetailsLoading}
              name={"District"}
              value={districtOptionsObject?.[details?.district_id]?.name || "-"}
            />{" "}
            <NameValueComponent
              isLoading={isDetailsLoading}
              name={"Local Level"}
              value={
                localLevelOptionsObject?.[details?.local_level_id]?.name || "-"
              }
            />
          </div>
        </FormWrapperComponent>
        <FormWrapperComponent title={"Contact Person Details"}>
          <div className={"grid grid-cols-3 gap-5 items-start"}>
            <NameValueComponent
              isLoading={isDetailsLoading}
              name={"Name"}
              value={details?.additional_details?.contact_person_name || "-"}
            />{" "}
            <NameValueComponent
              isLoading={isDetailsLoading}
              name={"Phone number"}
              value={
                details?.additional_details?.contact_person_contact_no || "-"
              }
            />
          </div>
        </FormWrapperComponent>
        <FormWrapperComponent title={"Additional Details"}>
          <div className={"grid grid-cols-3 gap-5 items-start"}>
            <NameValueComponent
              isLoading={isDetailsLoading}
              name={"Head Teacher Name"}
              value={details?.additional_details?.headteacher_name || "-"}
            />

            {details?.additional_details?.signature && (
              <div className={"col-span-3"}>
                <DocumentViewCard
                  filePath={details?.additional_details?.signature || "-"}
                  isImageView
                />
              </div>
            )}
          </div>
        </FormWrapperComponent>
      </div>
    </PageTemplate>
  );
}

export default TenantDetailsPage;
