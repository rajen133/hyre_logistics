import React from "react";
import { useFormikContext } from "formik";
import { IVendor } from "interfaces";
import { MyInput } from "components";

function EditVendorForm() {
  const { values } = useFormikContext<IVendor>();
  return (
    <div className={"flex flex-col gap-10"}>
      <div className={"grid grid-cols-2 gap-5 items-start"}>
        <MyInput
          name={"name"}
          label={"Name"}
          placeholder={"Eg: Hyre cargo"}
          isRequired
        />
        <MyInput
          name={"legalName"}
          label={"Legal name"}
          placeholder={"Eg: Hyre cargo pvt. ltd."}
          isRequired
        />
      </div>
      {/*  TODO: logo, displayPicture*/}

      <div className={"flex flex-col gap-5"}>
        <span className={"font-bold text-[1.4rem]"}>Contact Information</span>
        <div className={"grid grid-cols-2 gap-5 items-start"}>
          <MyInput
            name={"primaryEmail"}
            label={"Email"}
            placeholder={"Eg: hyre.cargo@hyre.com.np"}
            isRequired
          />
          <MyInput
            name={"website"}
            label={"Website"}
            placeholder={"Eg: hyre.cargo.com.np"}
          />

          <div className={"col-span-2 grid grid-cols-2 gap-5 items-start"}>
            <MyInput
              name={"phone"}
              label={"Phone"}
              placeholder={"Eg: 9844111111"}
              isRequired
            />{" "}
            <MyInput
              name={"secondaryPhone"}
              label={"Secondary phone"}
              placeholder={"Eg: 9844111111"}
            />
          </div>
        </div>
      </div>
      <div className={"flex flex-col gap-5"}>
        <span className={"font-bold text-[1.4rem]"}>Business Details</span>
        <div className={"col-span-2 grid grid-cols-2 gap-5 items-start"}>
          <MyInput
            name={"pan.number"}
            label={"PAN"}
            placeholder={"Eg: 89782134"}
          />
          <MyInput
            name={"ocr.number"}
            label={"OCR"}
            placeholder={"Eg: 9844111111"}
            isRequired
          />
          <MyInput
            name={"pan.remarks"}
            label={"PAN remarks"}
            placeholder={"Eg: 89782134"}
          />{" "}
          <MyInput
            name={"ocr.remarks"}
            label={"OCR remarks"}
            placeholder={"Eg: 89782134"}
          />{" "}
          <MyInput
            inputType={"checkbox"}
            name={"pan.isVatRegistered"}
            label={"VAT registered"}
          />
          {/*  TODO: pan.image, ocr.image*/}
        </div>
      </div>
      <div className={"flex flex-col gap-5"}>
        <span className={"font-bold text-[1.4rem]"}>Ward Information</span>
        <div className={"col-span-2 grid grid-cols-2 gap-5 items-start"}>
          <MyInput
            name={"ward.number"}
            label={"Ward"}
            placeholder={"Eg: Lalitpur 9, Imadol"}
          />
          <MyInput
            name={"ward.remarks"}
            label={"Ward remarks"}
            placeholder={"Eg: 89782134"}
          />
          {/*  TODO: ward.image*/}
        </div>
      </div>
      {/*  TODO: contract*/}
      {/*  TODO: badge*/}
    </div>
  );
}

export default EditVendorForm;
