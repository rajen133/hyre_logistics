import React, { useContext, useEffect } from "react";
import {
  FormWrapperComponent,
  MyAD_BSDateField,
  MyCheckInput,
  MySelectField,
  MyTextField,
  MyUploadFile,
} from "components";
import {
  GenderTypeEnum,
  IconTypeEnum,
  InformationEnum,
  MaritalStatusEnum,
  StaffInterface,
} from "interfaces";
import { useOptionHook } from "hooks";
import {
  decodeBankOptionsHandler,
  decodeHouseOptionsHandler,
  decodeInformationOptionsHandler,
  decodeSectionOptionsHandler,
  decodeYearOptionsHandler,
  getBloodGroupOptionsHandler,
} from "utils";
import { OptionContext } from "context";
import { useFormikContext } from "formik";

function GeneralForm() {
  const { values, errors } = useFormikContext<StaffInterface>();
  console.log(errors);
  const {
    options: { yearOptions, bankOptions },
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
            placeholder={"YYYY"}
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
      <FormWrapperComponent title={"Personal "}>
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
        <MyAD_BSDateField
          inputSize={"sm"}
          label={"DOB"}
          isRequired
          bsDateFieldName={"dob_bs"}
          adDateFieldName={"dob_ad"}
        />
        <div className={"flex flex-col gap-4 pt-2"}>
          <span className={"input_label text-[12px]"}>Gender</span>
          <div className={"flex items-center gap-3"}>
            <MyCheckInput
              inputSize={"sm"}
              iconType={IconTypeEnum.RADIO}
              defaultValue={GenderTypeEnum.MALE}
              label={"Male"}
              name={"gender"}
            />{" "}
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
        </div>{" "}
        <div className={"flex flex-col gap-4 pt-2"}>
          <span className={"input_label text-[12px]"}>Marital status</span>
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
          label={"Name (in Nepali)"}
        />
        <MySelectField
          inputSize={"sm"}
          name={"nationality"}
          label={"Nationality"}
          option={{
            selectOptions: decodeInformationOptionsHandler(nationalityOptions),
          }}
        />
        <MyTextField
          inputSize={"sm"}
          name={"citizenship_no"}
          placeholder={"eg: 14-4558-1458-11"}
          label={"Citizenship number"}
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
      <FormWrapperComponent title={"Family"}>
        <div className={"grid grid-cols-3 gap-3  items-start"}>
          <MyTextField
            inputSize={"sm"}
            name={"father_name"}
            placeholder={"eg: John Doe "}
            label={"Father name"}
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
            label={"Temporary address"}
          />
          <MyTextField
            inputSize={"sm"}
            isRequired
            name={"contact_no"}
            placeholder={"+977"}
            label={"Contact"}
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
            label={"Bank"}
            option={{
              selectOptions: decodeBankOptionsHandler(bankOptions),
            }}
          />
          <MyTextField
            inputSize={"sm"}
            name={"account_no"}
            isRequired
            placeholder={"eg: 1245125454a54aw45 "}
            label={"Account number"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"branch"}
            isRequired
            placeholder={"eg: Putalisadak, Kathmandu "}
            label={"Branch"}
          />
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Others"}>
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
            name={"insurance_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"Insurance number"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"pf_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"Provident fund number"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"trk_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"TRK number"}
          />{" "}
          <MyTextField
            inputSize={"sm"}
            name={"pan_no"}
            placeholder={"eg: 1245125454a54aw45 "}
            label={"PAN number"}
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
