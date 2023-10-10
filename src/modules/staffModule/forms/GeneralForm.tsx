import React, { useContext, useMemo } from "react";
import {
  FormWrapperComponent,
  MyCheckInput,
  MySelectField,
  MyTextField,
  MyUploadFile,
} from "components";
import { AD_BSForm } from "contents";
import {
  ConstantEnum,
  GenderTypeEnum,
  IconTypeEnum,
  InformationEnum,
  MaritalStatusEnum,
  StaffInterface,
} from "interfaces";
import { useOptionHook } from "hooks";
import {
  decodeBankOptionsHandler,
  decodeInformationOptionsHandler,
} from "utils";
import { OptionContext } from "context";
import { useFormikContext } from "formik";

function GeneralForm() {
  const { values } = useFormikContext<StaffInterface>();
  const {
    options: { bankOptions },
    optionObjects: { informationOptionsObject },
  } = useContext(OptionContext);
  const { getInformationOptionHandler } = useOptionHook();
  const nationalityOptions = getInformationOptionHandler(
    InformationEnum.NATIONALITY
  );
  const languageOptions = getInformationOptionHandler(InformationEnum.LANGUAGE);
  const casteOptions = getInformationOptionHandler(InformationEnum.CASTE);
  const hiredByOptions = getInformationOptionHandler(
    InformationEnum["HIRED-BY"]
  );
  const staffTypeOptions = getInformationOptionHandler(
    InformationEnum["STAFF-TYPE"]
  );
  const disabilityOptions = getInformationOptionHandler(
    InformationEnum.DISABILITY
  );
  const isNepaleseNationality = useMemo(() => {
    if (
      informationOptionsObject[values?.nationality]?.sub_category ===
      ConstantEnum.NEPALESE
    ) {
      return true;
    } else {
      return false;
    }
  }, [values?.nationality]);
  return (
    <div className={"flex flex-col gap-3"}>
      <FormWrapperComponent title={""}>
        <div className={"grid grid-cols-3 gap-3 items-start"}>
          <MySelectField
            option={{
              selectOptions: decodeInformationOptionsHandler(staffTypeOptions),
            }}
            inputSize={"sm"}
            name={"staff_type_id"}
            label={"Staff Type"}
            isRequired
          />
          <MyTextField
            inputSize={"sm"}
            name={"hired_year"}
            label={"Hired year"}
            type={"number"}
            placeholder={"eg: 2070"}
            isRequired
          />
          <MySelectField
            inputSize={"sm"}
            label={"Hired by"}
            name={"hired_by"}
            option={{
              selectOptions: decodeInformationOptionsHandler(hiredByOptions),
            }}
          />{" "}
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Personal Information"}>
        <div className={"grid grid-cols-3 gap-3 items-start"}>
          <MyTextField
            inputSize={"sm"}
            isRequired
            name={"first_name"}
            placeholder={"eg: John"}
            label={"First name"}
          />
          <MyTextField
            inputSize={"sm"}
            name={"middle_name"}
            placeholder={"eg: Kumar"}
            label={"Middle name"}
          />
          <MyTextField
            inputSize={"sm"}
            isRequired
            name={"last_name"}
            placeholder={"eg: Doe"}
            label={"Last name"}
          />
        </div>
      </FormWrapperComponent>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <AD_BSForm
          size={"sm"}
          name={{
            adName: "dob_ad",
            bsName: "dob_bs",
          }}
          label={{
            bsLabel: "Date of Birth (BS)",
            adLabel: "Date of Birth (AD)",
          }}
        />
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <div className={"flex flex-col gap-2"}>
          <span className={"input_label text-[12px]"}>
            Gender <span className={"text-red-500 "}>*</span>
          </span>
          <div className={"flex items-center gap-3"}>
            <MyCheckInput
              inputSize={"sm"}
              iconType={IconTypeEnum.RADIO}
              defaultValue={GenderTypeEnum.MALE}
              label={"Male"}
              name={"gender"}
            />
            <MyCheckInput
              inputSize={"sm"}
              iconType={IconTypeEnum.RADIO}
              defaultValue={GenderTypeEnum?.FEMALE}
              label={"Female"}
              name={"gender"}
            />
            <MyCheckInput
              inputSize={"sm"}
              iconType={IconTypeEnum.RADIO}
              defaultValue={GenderTypeEnum?.OTHER}
              label={"Other"}
              name={"gender"}
            />
          </div>
        </div>
        <div className={"flex flex-col gap-2"}>
          <span className={"input_label text-[12px]"}>
            Marital status
            <span className={"text-red-500 "}>*</span>
          </span>
          <div className={"flex items-center gap-3"}>
            <MyCheckInput
              inputSize={"sm"}
              iconType={IconTypeEnum.RADIO}
              defaultValue={MaritalStatusEnum.MARRIED}
              label={"Married"}
              name={"marital_status"}
            />{" "}
            <MyCheckInput
              inputSize={"sm"}
              iconType={IconTypeEnum.RADIO}
              defaultValue={MaritalStatusEnum?.UN_MARRIED}
              label={"Unmarried"}
              name={"marital_status"}
            />
          </div>
        </div>
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <MyTextField
          inputSize={"sm"}
          name={"name_in_nepali"}
          placeholder={"eg: जोन कुमार डो "}
          isRequired
          label={"Name (in Nepali)"}
        />
        <MySelectField
          inputSize={"sm"}
          name={"nationality"}
          label={"Nationality"}
          isRequired
          option={{
            selectOptions: decodeInformationOptionsHandler(nationalityOptions),
          }}
        />
        <MyTextField
          inputSize={"sm"}
          name={"citizenship_no"}
          placeholder={"eg: 14-4558-1458-11"}
          label={
            isNepaleseNationality ? "Citizenship number" : "Passport number"
          }
        />
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <MyUploadFile
          inputSize={"sm"}
          documentType={"image"}
          name={"image"}
          label={"Image"}
        />
      </div>
      <FormWrapperComponent title={"Family Details"}>
        <div className={"grid grid-cols-3 gap-3  items-start"}>
          <MyTextField
            inputSize={"sm"}
            name={"father_name"}
            placeholder={"eg: John Doe "}
            label={"Father name"}
            isRequired
          />
          <MyTextField
            inputSize={"sm"}
            name={"mother_name"}
            isRequired
            placeholder={"eg: John Doe "}
            label={"Mother name"}
          />
          {values?.marital_status === 0 && (
            <MyTextField
              inputSize={"sm"}
              name={"spouse_name"}
              isRequired
              placeholder={"eg: John Doe "}
              label={"Spouse name"}
            />
          )}
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Contact Information"}>
        <div className={"grid grid-cols-3 gap-3  items-start"}>
          <MyTextField
            inputSize={"sm"}
            isRequired
            name={"permanent_address"}
            placeholder={"eg: Sundar tole, Jadibutti, Kathmandu "}
            label={"Permanent address"}
          />
          <MyTextField
            inputSize={"sm"}
            name={"temporary_address"}
            isRequired
            placeholder={"eg: Sundar tole, Jadibutti, Kathmandu "}
            label={"Residential address"}
          />
          <MyTextField
            inputSize={"sm"}
            isRequired
            name={"contact_no"}
            placeholder={"eg: +977"}
            label={"Contact Number"}
          />
          <MyTextField
            inputSize={"sm"}
            name={"email"}
            placeholder={"eg: johndoe@smis.com"}
            label={"Email"}
          />
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Bank Details"}>
        <div className={"grid grid-cols-3 gap-3  items-start"}>
          <MySelectField
            inputSize={"sm"}
            name={"bank_id"}
            label={"Name"}
            option={{
              selectOptions: decodeBankOptionsHandler(bankOptions),
            }}
          />
          <MyTextField
            inputSize={"sm"}
            name={"branch"}
            placeholder={"eg: Putalisadak, Kathmandu "}
            label={"Branch"}
          />
          <MyTextField
            inputSize={"sm"}
            name={"account_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"Account number"}
          />{" "}
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Other Information"}>
        <div className={"flex flex-col gap-3  "}>
          <div className={"grid grid-cols-3 gap-3  items-start"}>
            <MySelectField
              inputSize={"sm"}
              name={"mother_tongue"}
              label={"Mother tongue"}
              option={{
                selectOptions: decodeInformationOptionsHandler(languageOptions),
              }}
            />
            <MySelectField
              inputSize={"sm"}
              name={"caste_id"}
              label={"Caste"}
              option={{
                selectOptions: decodeInformationOptionsHandler(casteOptions),
              }}
            />
            <MySelectField
              inputSize={"sm"}
              name={"disability_id"}
              label={"Disability"}
              option={{
                selectOptions:
                  decodeInformationOptionsHandler(disabilityOptions),
              }}
            />
          </div>
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Document Details"}>
        <div className={"grid grid-cols-3 gap-3  items-start"}>
          <MyTextField
            inputSize={"sm"}
            name={"license_no"}
            isRequired
            placeholder={"eg: 1245125454a54aw45 "}
            label={"License number"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"license_issued_date"}
            isRequired
            type={"date"}
            label={"License issued date"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"pan_no"}
            placeholder={"eg: 123456789 "}
            isRequired
            label={"PAN number"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"insurance_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"Insurance number"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"pf_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"PF number"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"trk_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"TRK number"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"cit_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"CIT number"}
          />
        </div>
      </FormWrapperComponent>
    </div>
  );
}

export default GeneralForm;
