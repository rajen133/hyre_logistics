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
  ParamsStringEnum,
  StudentInterface,
  YearTypeEnum,
} from "interfaces";
import { useFormSaveHook, useOptionHook } from "hooks";
import {
  decodeGradeOptionsHandler,
  decodeHouseOptionsHandler,
  decodeInformationOptionsHandler,
  decodeSectionOptionsHandler,
  decodeYearOptionsHandler,
  getBloodGroupOptionsHandler,
} from "utils";
import { OptionContext } from "context";
import { useFormikContext } from "formik";
import { useParams } from "react-router-dom";

function GeneralForm() {
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const {setFormDataHandler} = useFormSaveHook()
  const { values, setFieldValue } = useFormikContext<StudentInterface>();
  const {
    options: { yearOptions, gradeOptions, sectionOptions, houseOptions },
    optionObjects: { informationOptionsObject },
  } = useContext(OptionContext);
  // const {studentDetails} = useContext(StudentContext)
  const { getInformationOptionHandler } = useOptionHook();
  const nationalityOptions = getInformationOptionHandler(
    InformationEnum.NATIONALITY
  );
  const languageOptions = getInformationOptionHandler(InformationEnum.LANGUAGE);
  const casteOptions = getInformationOptionHandler(InformationEnum.CASTE);
  const disabilityOptions = getInformationOptionHandler(
    InformationEnum.DISABILITY
  );
  const bloodGroupOptions = getBloodGroupOptionsHandler();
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
    if (!values?.year_id) {
      let activeYear = yearOptions?.find(
        (e) => e?.year_type?.code === YearTypeEnum.ACADEMIC && e?.status == 1
      );
      setFieldValue("year_id", activeYear?.id, false);
      setFieldValue("admitted_year", activeYear?.code, false);
    }
  }, [yearOptions]);
  useEffect(() => {
    if (!editID) {
      setFormDataHandler(LocalStorageNameEnum.STUDENT_FORM, values);
    }
  }, [values]);

  return (
    <div className={"flex flex-col gap-3"}>
      <FormWrapperComponent title={"Academic Information"}>
        <div className={"grid grid-cols-12 items-center gap-5"}>
          <div className={"grid grid-cols-3 col-span-10 gap-3 items-start"}>
            <MyTextField
              inputSize={"sm"}
              name={"admitted_year"}
              label={"Admitted Year"}
              placeholder={"eg: 2070"}
              type={"number"}
              isRequired
            />
            <MySelectField
              inputSize={"sm"}
              isRequired
              option={{
                selectOptions: decodeYearOptionsHandler(
                  yearOptions,
                  YearTypeEnum.ACADEMIC
                ),
              }}
              abbreviation={"Current year"}
              label={"Academic Year"}
              name={"year_id"}
            />{" "}
            <MySelectField
              inputSize={"sm"}
              isRequired
              option={{
                selectOptions: decodeGradeOptionsHandler(gradeOptions),
              }}
              label={"Grade"}
              name={"grade_id"}
            />{" "}
            <MySelectField
              inputSize={"sm"}
              option={{
                selectOptions: decodeSectionOptionsHandler(sectionOptions),
              }}
              isRequired
              label={"Section"}
              name={"section_id"}
            />
            <MySelectField
              inputSize={"sm"}
              option={{
                selectOptions: decodeHouseOptionsHandler(houseOptions),
              }}
              label={"House"}
              name={"house_id"}
            />
            <MyTextField
              inputSize={"sm"}
              placeholder={"eg: 14 "}
              label={"Roll No."}
              name={"roll_no"}
              isNiceToHave
            />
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
          isRequired
          placeholder={"eg: जोन कुमार डो "}
          label={"Name"}
          abbreviation={"in Nepali"}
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

        <div className={"flex flex-col gap-2 pt-2"}>
          <span className={"input_label text-[12px]"}>
            Gender
            <span className={"text-red-500 "}>*</span>
          </span>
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
        </div>
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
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
          isRequired
          name={"national_id"}
          placeholder={"eg: 14-4558-1458-11"}
          label={isNepaleseNationality ? "National ID" : "Passport No."}
        />

        <MyTextField
          inputSize={"sm"}
          placeholder={"eg: 14-4558-1458-11"}
          name={"birth_certificate_no"}
          label={"Birth Certificate No."}
        />
      </div>{" "}
      <FormWrapperComponent title={"Contact Information"}>
        <div className={"grid grid-cols-3 gap-3  items-start"}>
          <MyTextField
            inputSize={"sm"}
            name={"permanent_address"}
            isRequired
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
            placeholder={"eg: 98********"}
            label={"Contact No."}
          />

          <MyTextField
            inputSize={"sm"}
            name={"email"}
            placeholder={"eg: johndoe@smis.com"}
            label={"Email"}
          />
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
            <MySelectField
              inputSize={"sm"}
              name={"blood_group"}
              label={"Blood Group"}
              option={{
                selectOptions: bloodGroupOptions,
              }}
            />
          </div>
        </div>
      </FormWrapperComponent>
    </div>
  );
}

export default GeneralForm;
