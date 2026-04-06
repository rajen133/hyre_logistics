import React, { useContext, useEffect, useRef, useState } from "react";
import { Form, Formik } from "formik";
import { DownOutlined } from "@ant-design/icons";
import { MyFormSubmitButton, MyInput, PageTemplate } from "components";
import { PageLinks } from "constant";
import { CountryType, DeliveryLocationTypeEnum, IDeliveryLocation } from "interfaces";
import { useNavigate, useSearchParams } from "react-router-dom";
import { DeliveryLocationFormik } from "../helpers";
import { DeliveryLocationContext } from "../context";
import { useQueryParams } from "hooks";
import { OptionContext } from "context";
import { getCountryOptions, getDeliveryLocationOptions } from "utils";

const parsePolygon = (value?: string) => {
  if (!value?.trim()) return null;
  return JSON.parse(value);
};

function EditDeliveryLocationPage() {
  const { editId, getResponsiveBackLink } = useQueryParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { editHandler, details, getDetailsHandler } = useContext(DeliveryLocationContext);
  const {
    options: { deliveryLocations },
    handlers: { getDeliveryLocationOptions: hydrateDeliveryLocationOptions },
  } = useContext(OptionContext);
  const forcedNodeType = !editId
    ? (searchParams.get("nodeType") as DeliveryLocationTypeEnum | null)
    : null;
  const forcedParentId = !editId ? searchParams.get("parentID") : null;
  const resolvedBackLink = getResponsiveBackLink();
  const getDetailsHandlerRef = useRef(getDetailsHandler);
  const hydrateDeliveryLocationOptionsRef = useRef(hydrateDeliveryLocationOptions);
  const [showAdvancedDetails, setShowAdvancedDetails] = useState(false);

  useEffect(() => {
    getDetailsHandlerRef.current = getDetailsHandler;
  }, [getDetailsHandler]);

  useEffect(() => {
    hydrateDeliveryLocationOptionsRef.current = hydrateDeliveryLocationOptions;
  }, [hydrateDeliveryLocationOptions]);

  useEffect(() => {
    void hydrateDeliveryLocationOptionsRef.current();
    if (editId) {
      void getDetailsHandlerRef.current(editId);
    }
  }, [editId]);

  const onSubmit = async (values: Record<string, unknown>) => {
    const payload: Record<string, unknown> = {
      ...values,
      polygon: parsePolygon(values?.polygonJson as string | undefined),
    };
    delete payload.polygonJson;

    await editHandler(payload, {
      onSuccess: async () => {
        navigate(resolvedBackLink || PageLinks.deliveryLocation.list);
      },
    });
  };

  const createTitle =
    forcedNodeType === DeliveryLocationTypeEnum.REGION
      ? "Create Region"
      : forcedNodeType === DeliveryLocationTypeEnum.SUB_ZONE
        ? "Create Sub-zone"
        : forcedNodeType === DeliveryLocationTypeEnum.COUNTRY
          ? "Create Country"
          : "Create Service Zone";

  return (
    <PageTemplate
      breadcrumb={[
        { name: "Home", path: PageLinks.dashboard.list },
        { name: "Service Zones", path: PageLinks.deliveryLocation.list },
        { name: editId ? "Edit Service Zone" : createTitle },
      ]}
      backLink={resolvedBackLink}
      title={editId ? "Edit Service Zone" : createTitle}
    >
      <Formik
        enableReinitialize
        initialValues={DeliveryLocationFormik.initialValue({
          ...(editId ? details : {}),
          ...(forcedNodeType ? { nodeType: forcedNodeType } : {}),
          ...(forcedParentId ? { parent: forcedParentId } : {}),
        })}
        validationSchema={DeliveryLocationFormik.validationSchema}
        onSubmit={onSubmit}
      >
        {({ values }) => {
          const selectedType = values?.nodeType as DeliveryLocationTypeEnum;
          const parentOptions =
            selectedType === DeliveryLocationTypeEnum.REGION
              ? getDeliveryLocationOptions(deliveryLocations, DeliveryLocationTypeEnum.COUNTRY)
              : selectedType === DeliveryLocationTypeEnum.SUB_ZONE
                ? getDeliveryLocationOptions(deliveryLocations, DeliveryLocationTypeEnum.REGION)
                : [];

          const selectedParent = deliveryLocations.find(
            (location) => location?._id === values?.parent
          ) as IDeliveryLocation | undefined;
          const derivedCountry =
            selectedParent?.resolvedHierarchy?.country?.country ||
            selectedParent?.country ||
            values?.country;

          return (
            <Form className="flex flex-col gap-5">
              <MyInput
                name="nodeType"
                label="Service zone type"
                inputType="select"
                allowClear={false}
                disabled={Boolean(editId || forcedNodeType)}
                options={[
                  { label: "Country", value: DeliveryLocationTypeEnum.COUNTRY },
                  { label: "Region", value: DeliveryLocationTypeEnum.REGION },
                  { label: "Sub-zone", value: DeliveryLocationTypeEnum.SUB_ZONE },
                ]}
                isRequired
              />

              {selectedType === DeliveryLocationTypeEnum.COUNTRY ? (
                <MyInput
                  name="country"
                  label="Country"
                  inputType="select"
                  allowClear={false}
                  disabled={Boolean(editId)}
                  options={getCountryOptions()}
                  isRequired
                />
              ) : (
                <>
                  <MyInput
                    name="parent"
                    label={selectedType === DeliveryLocationTypeEnum.REGION ? "Country" : "Region"}
                    inputType="select"
                    allowClear={false}
                    options={parentOptions}
                    disabled={Boolean(forcedParentId)}
                    isRequired
                  />
                  <MyInput
                    name="name"
                    label={
                      selectedType === DeliveryLocationTypeEnum.REGION
                        ? "Region name"
                        : "Sub-zone name"
                    }
                    placeholder={
                      selectedType === DeliveryLocationTypeEnum.REGION
                        ? "Enter region name"
                        : "Enter sub-zone name"
                    }
                    isRequired
                  />
                  {selectedType === DeliveryLocationTypeEnum.SUB_ZONE ? (
                    <div className="flex flex-col gap-1">
                      <label className="text-sm font-medium text-[#344054]">Country</label>
                      <div className="min-h-[40px] rounded-lg border border-[#d0d5dd] bg-[#f8fafc] px-3 py-2 text-sm text-[#475467]">
                        {derivedCountry ? String(derivedCountry) : "-"}
                      </div>
                    </div>
                  ) : null}
                </>
              )}

              <MyInput
                name="description"
                label="Description"
                inputType="text-area"
                placeholder="Optional description"
                maxLength={500}
                showCount
              />

              <div className="pt-1">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 py-1 text-left"
                  onClick={() => setShowAdvancedDetails((prev) => !prev)}
                >
                  <span className="text-sm font-medium text-[#344054]">Advanced Details</span>
                  <DownOutlined
                    className={`text-xs text-[#667085] transition-transform duration-200 ${
                      showAdvancedDetails ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showAdvancedDetails && (
                  <div className="pt-3">
                    <MyInput
                      name="polygonJson"
                      label="GIS Polygon JSON"
                      inputType="text-area"
                      placeholder='{"type":"Polygon","coordinates":[[[85.3,27.7],[85.4,27.7],[85.4,27.8],[85.3,27.7]]]}'
                      autoSize={{ minRows: 3, maxRows: 15 }}
                      style={{ overflowY: "auto" }}
                    />
                  </div>
                )}
              </div>

              <MyFormSubmitButton />
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}

export default EditDeliveryLocationPage;
