import React, { useContext, useEffect, useMemo } from "react";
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
  LocalStorageNameEnum,
  MaritalStatusEnum,
  ParamsStringEnum,
  StaffInterface,
} from "interfaces";
import { useFormSaveHook, useOptionHook } from "hooks";
import {
  decodeBankOptionsHandler,
  decodeInformationOptionsHandler,
} from "utils";
import { OptionContext } from "context";
import { useFormikContext } from "formik";
import { useParams } from "react-router-dom";

function GeneralForm() {
  const params = useParams<ParamsStringEnum>();
  const { values } = useFormikContext<StaffInterface>();
  const { setFormDataHandler } = useFormSaveHook();
  const isEdit = params?.id;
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
  useEffect(() => {
    if (!isEdit) {
      setFormDataHandler(LocalStorageNameEnum.STAFF_FORM, values);
    }
  }, [isEdit, values]);
  return (
    <div className={"flex flex-col gap-3"}>
      <FormWrapperComponent title={""}>
        <div className={"grid grid-cols-10 items-start gap-5"}>
          <div className={"grid grid-cols-3  col-span-8 gap-3 items-start"}>
            <MySelectField
              option={{
                selectOptions:
                  decodeInformationOptionsHandler(staffTypeOptions),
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
          <div className={"flex flex-1 justify-center items-end col-span-2"}>
            <MyUploadFile
              inputSize={"sm"}
              documentType={"image"}
              name={"image"}
              uploadInputLabel={"3X3 passport size photo"}
            />
          </div>
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Personal Information"}>
        <div className={"grid grid-cols-3 gap-3 items-start"}>
          <MyTextField
            inputSize={"sm"}
            isRequired
            name={"first_name"}
            placeholder={"eg: John"}
            label={"First Name"}
          />
          <MyTextField
            inputSize={"sm"}
            name={"middle_name"}
            placeholder={"eg: Kumar"}
            label={"Middle Name"}
          />
          <MyTextField
            inputSize={"sm"}
            isRequired
            name={"last_name"}
            placeholder={"eg: Doe"}
            label={"Last Name"}
          />
        </div>
      </FormWrapperComponent>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <MyTextField
          inputSize={"sm"}
          name={"name_in_nepali"}
          placeholder={"eg: जोन कुमार डो "}
          isRequired
          label={"Name (in Nepali)"}
        />
        <AD_BSForm
          size={"sm"}
          isRequired
          name={{
            adName: "dob_ad",
            bsName: "dob_bs",
          }}
          label={{
            bsLabel: "Date of Birth",
            adLabel: "Date of Birth",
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
            Marital Status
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
        <MySelectField
          inputSize={"sm"}
          isRequired
          name={"nationality"}
          label={"Nationality"}
          option={{
            selectOptions: decodeInformationOptionsHandler(nationalityOptions),
          }}
        />
        <MyTextField
          inputSize={"sm"}
          isRequired
          name={"citizenship_no"}
          placeholder={"eg: 14-4558-1458-11"}
          label={isNepaleseNationality ? "Citizenship No." : "Passport No."}
        />
      </div>
      <FormWrapperComponent title={"Family Information"}>
        <div className={"grid grid-cols-3 gap-3  items-start"}>
          <MyTextField
            inputSize={"sm"}
            name={"father_name"}
            placeholder={"eg: John Doe "}
            label={"Father Name"}
          />
          <MyTextField
            inputSize={"sm"}
            name={"mother_name"}
            placeholder={"eg: John Doe "}
            label={"Mother Name"}
          />
          {values?.marital_status === 0 && (
            <MyTextField
              inputSize={"sm"}
              name={"spouse_name"}
              placeholder={"eg: John Doe "}
              label={"Spouse Name"}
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
            label={"Permanent Address"}
          />
          <MyTextField
            inputSize={"sm"}
            name={"temporary_address"}
            isRequired
            placeholder={"eg: Sundar tole, Jadibutti, Kathmandu "}
            label={"Residential Address"}
          />
          <MyTextField
            inputSize={"sm"}
            isRequired
            name={"contact_no"}
            placeholder={"eg: 977"}
            label={"Contact No."}
          />
          <MyTextField
            inputSize={"sm"}
            name={"email"}
            isRequired
            placeholder={"eg: johndoe@smis.com"}
            label={"Email"}
          />
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Bank Information"}>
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
            label={"Account No."}
          />{" "}
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Document Information"}>
        <div className={"grid grid-cols-3 gap-3  items-start"}>
          <MyTextField
            inputSize={"sm"}
            name={"license_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"Teacher's License No."}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"license_issued_date"}
            type={"date"}
            label={"License Issued Date"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"pan_no"}
            placeholder={"eg: 123456789 "}
            label={"PAN No."}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"insurance_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"Insurance No."}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"pf_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"PF No."}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"trk_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"TRK No."}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"cit_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"CIT No."}
          />
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Other Information"}>
        <div className={"flex flex-col gap-3  "}>
          <div className={"grid grid-cols-3 gap-3  items-start"}>
            <MySelectField
              inputSize={"sm"}
              name={"mother_tongue"}
              label={"Mother Tongue"}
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
    </div>
  );
}

export default GeneralForm;
