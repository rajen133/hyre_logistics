import React, { useContext, useMemo } from "react";
import { MyInput } from "components";
import { MyFile } from "components";
import { capitalizeFirstLetter, getBadgeOptions, getDeliveryLocationOptions } from "utils";
import { OptionContext } from "context";
import { DeliveryLocationTypeEnum, VendorUserTypeEnum } from "interfaces";
import { useFormikContext } from "formik";
import { APP_DOMAIN_SUFFIX } from "configs";
import { IVendorFormValues } from "../helpers";

const SLUG_REGEX = /^[a-z][a-z0-9-]{2,9}$/;

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
    <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
    {children}
  </section>
);

function EditVendorForm({ isEditMode = false }: { isEditMode?: boolean }) {
  const {
    options: { badges, deliveryLocations },
    optionObject: { deliveryLocationObject },
  } = useContext(OptionContext);
  const { values } = useFormikContext<IVendorFormValues>();

  const domainLink = useMemo(() => {
    const slug = values?.slug?.toLowerCase()?.trim();
    if (!slug || !SLUG_REGEX.test(slug)) return "";
    return `https://${slug}${APP_DOMAIN_SUFFIX}`;
  }, [values?.slug]);

  const selectedServiceArea = useMemo(() => {
    return deliveryLocationObject?.[values?.serviceArea || ""];
  }, [deliveryLocationObject, values?.serviceArea]);

  const subZoneOptions = useMemo(() => {
    return getDeliveryLocationOptions(deliveryLocations, DeliveryLocationTypeEnum.SUB_ZONE);
  }, [deliveryLocations]);

  return (
    <div className={"flex flex-col gap-5"}>
      <Section title="Basic Information">
        <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4"}>
          <MyInput name={"vendorID"} label={"Vendor ID"} placeholder={"Enter vendor id"} />
          <MyInput
            name={"vendorType"}
            label={"Vendor Type"}
            inputType={"select"}
            options={[
              {
                label: capitalizeFirstLetter("INTERNATIONAL CARGO"),
                value: VendorUserTypeEnum.INTERNATIONAL_CARGO_VENDOR,
              },
              {
                label: capitalizeFirstLetter("DOMESTIC_LOGISTIC"),
                value: VendorUserTypeEnum.DOMESTIC_LOGISTIC_VENDOR,
              },
            ]}
            placeholder={"Select vendor type"}
            isRequired
            allowClear={false}
          />

          <MyInput name={"name"} label={"Name"} placeholder={"Eg: Hyre cargo"} isRequired />
          <MyInput
            name={"legalName"}
            label={"Legal name"}
            placeholder={"Eg: Hyre cargo pvt. ltd."}
            isRequired
          />

          <div>
            <label className="text-sm font-medium text-gray-700">
              Domain <span className="text-red-500">*</span>
            </label>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="flex-1">
                <MyInput name={"slug"} placeholder={"subdomain"} isRequired disabled={isEditMode} />
              </div>
              <span className="text-sm text-gray-700 whitespace-nowrap">{APP_DOMAIN_SUFFIX}</span>
              <button
                type="button"
                disabled={!domainLink}
                onClick={() => window.open(domainLink, "_blank", "noopener,noreferrer")}
                className="h-[36px] w-[36px] rounded-md border border-gray-300 flex items-center justify-center text-sm font-semibold text-blue-600 disabled:text-gray-400 disabled:border-gray-200"
                title="Open domain in new tab"
              >
                ↗
              </button>
            </div>
          </div>

          <MyFile label={"Display Image"} name={"displayPicture"} />
          <MyFile label={"Logo"} name={"logo"} />
          <MyInput name={"isFeatured"} label={"Featured"} inputType={"checkbox"} isRequired />
          <MyInput
            placeholder={"Select badge"}
            name={"badge"}
            label={"Badge"}
            inputType={"select"}
            options={getBadgeOptions(badges)}
          />
        </div>
      </Section>

      <Section title="Contact Information">
        <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4 items-start"}>
          <MyInput
            name={"primaryEmail"}
            label={"Email"}
            placeholder={"Eg: hyre.cargo@hyre.com.np"}
            isRequired
          />
          <MyInput name={"website"} label={"Website"} placeholder={"Eg: hyre.cargo.com.np"} />
          <MyInput
            name={"phone"}
            label={"Phone"}
            inputType={"phone"}
            placeholder={"Eg: 9844111111"}
            isRequired
          />
          <MyInput
            inputType={"phone"}
            name={"secondaryPhone"}
            label={"Secondary phone"}
            placeholder={"Eg: 9844111111"}
          />
        </div>
      </Section>

      <Section title="Business Details">
        <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4 items-start"}>
          <MyInput name={"pan.number"} label={"PAN"} placeholder={"Eg: 89782134"} />
          <MyInput name={"ocr.number"} label={"OCR"} placeholder={"Eg: 9844111111"} isRequired />
          <MyInput name={"pan.remarks"} label={"PAN remarks"} placeholder={"Remarks"} />
          <MyInput name={"ocr.remarks"} label={"OCR remarks"} placeholder={"Remarks"} />
          <MyFile label={"PAN Image"} name={"pan.image"} />
          <MyFile label={"OCR Image"} name={"ocr.image"} />
          <MyInput inputType={"checkbox"} name={"pan.isVatRegistered"} label={"VAT registered"} />
        </div>
      </Section>

      <Section title="Ward Information">
        <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4 items-start"}>
          <MyInput name={"ward.number"} label={"Ward"} placeholder={"Eg: Lalitpur 9, Imadol"} />
          <MyInput name={"ward.remarks"} label={"Ward remarks"} placeholder={"Remarks"} />
          <MyFile label={"Ward Image"} name={"ward.image"} />
        </div>
      </Section>

      <Section title="Address">
        <div className={"grid grid-cols-1 sm:grid-cols-2 gap-4 items-start"}>
          <MyInput
            name={"serviceArea"}
            label={"Service Area"}
            inputType={"select"}
            options={subZoneOptions}
            placeholder={"Select service area"}
            isRequired
            allowClear={false}
          />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-[#344054]">Country</label>
            <div className="min-h-[40px] rounded-lg border border-[#d0d5dd] bg-[#f8fafc] px-3 py-2 text-sm text-[#475467]">
              {selectedServiceArea?.resolvedHierarchy?.country?.country ||
                selectedServiceArea?.country ||
                "-"}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-[#344054]">Region</label>
            <div className="min-h-[40px] rounded-lg border border-[#d0d5dd] bg-[#f8fafc] px-3 py-2 text-sm text-[#475467]">
              {selectedServiceArea?.resolvedHierarchy?.region?.name || "-"}
            </div>
          </div>
          <MyInput
            name={`address.street`}
            placeholder={"Enter street"}
            label={"Street"}
            isRequired
          />
          <MyInput name={`address.city`} placeholder={"Enter city"} label={"City"} isRequired />
          <MyInput name={`address.county`} placeholder={"Enter county"} label={"County"} />
          <MyInput
            name={`address.postalCode`}
            placeholder={"Enter postal code"}
            label={"Postal code"}
            isRequired
          />
        </div>
      </Section>
    </div>
  );
}

export default EditVendorForm;
