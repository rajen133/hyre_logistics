import React, { useContext, useEffect, useMemo } from "react";
import {
  FormWrapperComponent,
  MyCheckInput,
  MySelectField,
  MyTextField,
  MyUploadFile,
} from "components";
import { AD_BSForm, GradeGroupForm } from "contents";
import {
  ConstantEnum,
  GenderTypeEnum,
  GeneralInformationValuesEnum,
  IconTypeEnum,
  InformationEnum,
  RoleTypeEnum,
  StudentFormAttributeParentNameEnum,
  StudentInterface,
  YearTypeEnum,
} from "interfaces";
import { useAuthorizationHook, useOptionHook } from "hooks";
import {
  decodeHouseOptionsHandler,
  decodeInformationOptionsHandler,
  decodeYearOptionsHandler,
  getBloodGroupOptionsHandler,
} from "utils";
import { AppContext, OptionContext } from "context";
import { useFormikContext } from "formik";
import { StudentContext } from "../context";
import { CheckStudentFormAccessClass } from "../helpers";

function GeneralForm() {
  const { values, setFieldValue } = useFormikContext<StudentInterface>();
  const {
    options: { yearOptions, houseOptions },
    optionObjects: { informationOptionsObject },
  } = useContext(OptionContext);
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { getInformationOptionHandler } = useOptionHook();
  const nationalityOptions = getInformationOptionHandler(
    InformationEnum.NATIONALITY,
  );
  // const languageOptions = getInformationOptionHandler(InformationEnum.LANGUAGE);
  // const casteOptions = getInformationOptionHandler(InformationEnum.CASTE);
  // const disabilityOptions = getInformationOptionHandler(
  //   InformationEnum.DISABILITY,
  // );
  const bloodGroupOptions = getBloodGroupOptionsHandler();
  const isNepaleseNationality = useMemo(() => {
    return (
      informationOptionsObject[values?.nationality]?.sub_category ===
      ConstantEnum.NEPALESE
    );
  }, [values?.nationality]);
  useEffect(() => {
    if (!values?.year_id) {
      let activeYear = yearOptions?.find(
        (e) => e?.year_type?.code === YearTypeEnum.ACADEMIC && e?.status == 1,
      );
      setFieldValue("year_id", activeYear?.id, false);
      setFieldValue("admitted_year", activeYear?.code, false);
    }
  }, [yearOptions]);
  useEffect(() => {
    if (!values?.nationality) {
      const nepaleseId = nationalityOptions?.find(
        (e) => e?.sub_category == ConstantEnum.NEPALESE,
      );
      if (nepaleseId) {
        setFieldValue("nationality", nepaleseId?.id, false);
      }
    }
  }, [values?.nationality]);

  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const { studentAttribute } = useContext(StudentContext);

  const CheckStudentFormAccessObj = new CheckStudentFormAccessClass(
    studentAttribute,
    isStudent,
    StudentFormAttributeParentNameEnum.GENERAL_INFORMATION,
  );
  const haveAcademicInformation =
    CheckStudentFormAccessObj.haveFieldAccess(
      GeneralInformationValuesEnum.ADMITTED_YEAR,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.YEAR_ID,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.GRADE_ID,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.SECTION_ID,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.STREAM_ID,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.IMAGE,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.ROLL_NO,
    );
  const havePersonalInformation =
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.FIRST_NAME,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.MIDDLE_NAME,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.LAST_NAME,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.NAME_IN_NEPALI,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.DOB_AD,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.DOB_BS,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.GENDER,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.NATIONALITY,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.BIRTH_CERTIFICATE_NO,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.NATIONAL_ID,
    );
  const haveContactInformation =
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.PERMANENT_ADDRESS,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.TEMPORARY_ADDRESS,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.CONTACT_NO,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.EMAIL,
    );
  const haveOtherInformation =
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.BLOOD_GROUP,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.MOTHER_TONGUE,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.CASTE_ID,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      GeneralInformationValuesEnum.DISABILITY_ID,
    );
  return (
    <div className={"flex flex-col gap-3"}>
      {haveAcademicInformation && (
        <FormWrapperComponent title={"Academic Information"}>
          <div className={"grid grid-cols-12 items-start gap-5"}>
            <div className={"grid grid-cols-3 col-span-10 gap-3 items-start"}>
              {CheckStudentFormAccessObj.haveFieldAccess(
                GeneralInformationValuesEnum.ADMITTED_YEAR,
              ) && (
                <MyTextField
                  inputSize={"sm"}
                  name={"admitted_year"}
                  label={"Admitted Year"}
                  placeholder={"eg: 2070"}
                  type={"number"}
                  isRequired
                />
              )}
              {CheckStudentFormAccessObj?.haveFieldAccess(
                GeneralInformationValuesEnum.YEAR_ID,
              ) && (
                <MySelectField
                  inputSize={"sm"}
                  isRequired
                  option={{
                    selectOptions: decodeYearOptionsHandler(
                      yearOptions,
                      YearTypeEnum.ACADEMIC,
                    ),
                  }}
                  abbreviation={"Current year"}
                  label={"Academic Year"}
                  name={"year_id"}
                />
              )}
              <GradeGroupForm
                year={{
                  hide: true,
                }}
                grade={{
                  hide: !CheckStudentFormAccessObj?.haveFieldAccess(
                    GeneralInformationValuesEnum.GRADE_ID,
                  ),
                }}
                section={{
                  hide: !CheckStudentFormAccessObj?.haveFieldAccess(
                    GeneralInformationValuesEnum.SECTION_ID,
                  ),
                }}
                stream={{
                  hide:
                    !CheckStudentFormAccessObj?.haveFieldAccess(
                      GeneralInformationValuesEnum.STREAM_ID,
                    ) || profileDetails?.preference?.features?.show_stream,
                }}
                level={{
                  hide:
                    !CheckStudentFormAccessObj?.haveFieldAccess(
                      GeneralInformationValuesEnum.LEVEL_ID,
                    ) || profileDetails?.preference?.features?.show_level,
                }}
                showLabel
                inputSize={"sm"}
              />
              {CheckStudentFormAccessObj?.haveFieldAccess(
                GeneralInformationValuesEnum.HOUSE_ID,
              ) &&
                profileDetails?.preference?.features?.show_house && (
                  <MySelectField
                    inputSize={"sm"}
                    option={{
                      selectOptions: decodeHouseOptionsHandler(houseOptions),
                    }}
                    label={"House"}
                    name={"house_id"}
                  />
                )}{" "}
              {CheckStudentFormAccessObj?.haveFieldAccess(
                GeneralInformationValuesEnum.ROLL_NO,
              ) && (
                <MyTextField
                  inputSize={"sm"}
                  placeholder={"eg: 14 "}
                  label={"Roll No."}
                  name={"roll_no"}
                  isNiceToHave
                />
              )}
            </div>
            <div className={"flex flex-1 justify-center items-end col-span-2"}>
              {CheckStudentFormAccessObj?.haveFieldAccess(
                GeneralInformationValuesEnum.IMAGE,
              ) && (
                <MyUploadFile
                  inputSize={"sm"}
                  documentType={"image"}
                  name={"image"}
                  uploadInputLabel={"3X3 passport size photo"}
                />
              )}
            </div>
          </div>
        </FormWrapperComponent>
      )}
      {havePersonalInformation && (
        <FormWrapperComponent title={"Personal Information"}>
          <div className={"grid grid-cols-3 gap-3 items-start"}>
            {CheckStudentFormAccessObj?.haveFieldAccess(
              GeneralInformationValuesEnum.FIRST_NAME,
            ) && (
              <MyTextField
                inputSize={"sm"}
                isRequired
                autoFocus
                name={"first_name"}
                placeholder={"eg: John"}
                label={"First Name"}
              />
            )}
            {/*{CheckStudentFormAccessObj?.haveFieldAccess(*/}
            {/*  GeneralInformationValuesEnum.MIDDLE_NAME,*/}
            {/*) && (*/}
            {/*  <MyTextField*/}
            {/*    inputSize={"sm"}*/}
            {/*    name={"middle_name"}*/}
            {/*    placeholder={"eg: Kumar"}*/}
            {/*    label={"Middle Name"}*/}
            {/*  />*/}
            {/*)}*/}
            {CheckStudentFormAccessObj?.haveFieldAccess(
              GeneralInformationValuesEnum.LAST_NAME,
            ) && (
              <MyTextField
                inputSize={"sm"}
                isRequired
                name={"last_name"}
                placeholder={"eg: Doe"}
                label={"Last Name"}
              />
            )}
            {CheckStudentFormAccessObj?.haveFieldAccess(
              GeneralInformationValuesEnum.NAME_IN_NEPALI,
            ) && (
              <MyTextField
                inputSize={"sm"}
                name={"name_in_nepali"}
                isRequired
                placeholder={"eg: जोन कुमार डो "}
                label={"Name"}
                abbreviation={"in Nepali"}
              />
            )}
          </div>
        </FormWrapperComponent>
      )}
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        {(CheckStudentFormAccessObj?.haveFieldAccess(
          GeneralInformationValuesEnum.DOB_AD,
        ) ||
          CheckStudentFormAccessObj?.haveFieldAccess(
            GeneralInformationValuesEnum.DOB_BS,
          )) && (
          <AD_BSForm
            inputSize={"sm"}
            isRequired
            styleType={"show-all"}
            name={{
              adName: "dob_ad",
              bsName: "dob_bs",
            }}
            label={{
              bsLabel: "Date of Birth (BS)",
              adLabel: "Date of Birth (AD)",
            }}
          />
        )}
        {CheckStudentFormAccessObj?.haveFieldAccess(
          GeneralInformationValuesEnum.GENDER,
        ) && (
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
        )}
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        {CheckStudentFormAccessObj?.haveFieldAccess(
          GeneralInformationValuesEnum.NATIONALITY,
        ) && (
          <MySelectField
            inputSize={"sm"}
            name={"nationality"}
            label={"Nationality"}
            isRequired
            option={{
              selectOptions:
                decodeInformationOptionsHandler(nationalityOptions),
            }}
          />
        )}{" "}
        {CheckStudentFormAccessObj?.haveFieldAccess(
          GeneralInformationValuesEnum.NATIONAL_ID,
        ) && (
          <MyTextField
            isNiceToHave
            inputSize={"sm"}
            name={"national_id"}
            placeholder={"eg: 14-4558-1458-11"}
            label={isNepaleseNationality ? "National ID" : "Passport No."}
          />
        )}{" "}
        {CheckStudentFormAccessObj?.haveFieldAccess(
          GeneralInformationValuesEnum.BIRTH_CERTIFICATE_NO,
        ) && (
          <MyTextField
            inputSize={"sm"}
            isNiceToHave
            placeholder={"eg: 14-4558-1458-11"}
            name={"birth_certificate_no"}
            label={"Birth Certificate No."}
          />
        )}
      </div>
      {haveContactInformation && (
        <FormWrapperComponent title={"Contact Information"}>
          <div className={"grid grid-cols-3 gap-3  items-start"}>
            {CheckStudentFormAccessObj?.haveFieldAccess(
              GeneralInformationValuesEnum.PERMANENT_ADDRESS,
            ) && (
              <MyTextField
                inputSize={"sm"}
                name={"permanent_address"}
                isRequired
                placeholder={"eg: Sundar tole, Jadibutti, Kathmandu "}
                label={"Permanent Address"}
              />
            )}
            {CheckStudentFormAccessObj?.haveFieldAccess(
              GeneralInformationValuesEnum.TEMPORARY_ADDRESS,
            ) && (
              <MyTextField
                inputSize={"sm"}
                name={"temporary_address"}
                isRequired
                placeholder={"eg: Sundar tole, Jadibutti, Kathmandu "}
                label={"Residential Address"}
              />
            )}
            {CheckStudentFormAccessObj?.haveFieldAccess(
              GeneralInformationValuesEnum.CONTACT_NO,
            ) && (
              <MyTextField
                inputSize={"sm"}
                isRequired
                name={"contact_no"}
                placeholder={"eg: 98********"}
                label={"Contact No."}
              />
            )}
            {CheckStudentFormAccessObj?.haveFieldAccess(
              GeneralInformationValuesEnum.EMAIL,
            ) && (
              <MyTextField
                inputSize={"sm"}
                name={"email"}
                placeholder={"eg: johndoe@smis.com"}
                label={"Email"}
              />
            )}
          </div>
        </FormWrapperComponent>
      )}
      {haveOtherInformation && (
        <FormWrapperComponent title={"Other Information"}>
          <div className={"flex flex-col gap-3  "}>
            <div className={"grid grid-cols-3 gap-3  items-start"}>
              {/*{CheckStudentFormAccessObj?.haveFieldAccess(*/}
              {/*  GeneralInformationValuesEnum.MOTHER_TONGUE,*/}
              {/*) && (*/}
              {/*  <MySelectField*/}
              {/*    inputSize={"sm"}*/}
              {/*    name={"mother_tongue"}*/}
              {/*    label={"Mother tongue"}*/}
              {/*    option={{*/}
              {/*      selectOptions:*/}
              {/*        decodeInformationOptionsHandler(languageOptions),*/}
              {/*    }}*/}
              {/*  />*/}
              {/*)}{" "}*/}
              {/*{CheckStudentFormAccessObj?.haveFieldAccess(*/}
              {/*  GeneralInformationValuesEnum.CASTE_ID,*/}
              {/*) && (*/}
              {/*  <MySelectField*/}
              {/*    inputSize={"sm"}*/}
              {/*    name={"caste_id"}*/}
              {/*    label={"Caste"}*/}
              {/*    option={{*/}
              {/*      selectOptions:*/}
              {/*        decodeInformationOptionsHandler(casteOptions),*/}
              {/*    }}*/}
              {/*  />*/}
              {/*)}*/}
              {/*{CheckStudentFormAccessObj?.haveFieldAccess(*/}
              {/*  GeneralInformationValuesEnum.DISABILITY_ID,*/}
              {/*) && (*/}
              {/*  <MySelectField*/}
              {/*    inputSize={"sm"}*/}
              {/*    name={"disability_id"}*/}
              {/*    label={"Disability"}*/}
              {/*    option={{*/}
              {/*      selectOptions:*/}
              {/*        decodeInformationOptionsHandler(disabilityOptions),*/}
              {/*    }}*/}
              {/*  />*/}
              {/*)}{" "}*/}
              {CheckStudentFormAccessObj?.haveFieldAccess(
                GeneralInformationValuesEnum.BLOOD_GROUP,
              ) && (
                <MySelectField
                  isNiceToHave
                  inputSize={"sm"}
                  name={"blood_group"}
                  label={"Blood Group"}
                  option={{
                    selectOptions: bloodGroupOptions,
                  }}
                />
              )}
            </div>
          </div>
        </FormWrapperComponent>
      )}
    </div>
  );
}

export default GeneralForm;
