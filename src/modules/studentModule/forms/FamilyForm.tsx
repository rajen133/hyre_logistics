import React, { useContext, useEffect } from "react";
import { FieldArray, useFormikContext } from "formik";
import {
  FormWrapperComponent,
  MyButton,
  MySelectField,
  MyTextField,
} from "components";
import {
  FamilyInformationValuesEnum,
  IconTypeEnum,
  InformationEnum,
  RoleTypeEnum,
  StudentFormAttributeParentNameEnum,
  StudentInterface,
} from "interfaces";
import { CheckStudentFormAccessClass, StudentFormikValue } from "../helpers";
import { useAuthorizationHook, useOptionHook } from "hooks";
import { decodeInformationOptionsHandler, getIconHelper } from "utils";
import { StudentContext } from "../context";

function AdditionalForm() {
  const { values, setFieldValue } = useFormikContext<StudentInterface>();
  const { getInformationOptionHandler } = useOptionHook();
  const relationshipOptions = getInformationOptionHandler(
    InformationEnum.RELATION,
  );
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const { studentAttribute } = useContext(StudentContext);

  const CheckStudentFormAccessObj = new CheckStudentFormAccessClass(
    studentAttribute,
    isStudent,
    StudentFormAttributeParentNameEnum.FAMILY_INFORMATION,
  );
  let CheckIcon = getIconHelper(IconTypeEnum.RADIO);
  let UnCheckIcon = getIconHelper(IconTypeEnum.RADIO_CIRCLE);
  useEffect(() => {
    (async () => {
      if (values?.families?.length - 1 == values?.indexForEmergencyContact) {
        let details = values?.families?.[values?.indexForEmergencyContact];
        if (details?.name && details?.contact_no && details?.relationship) {
          await setFieldValue(
            "emergency_contact_person_contact_no",
            details?.contact_no,
          );
          await setFieldValue("emergency_contact_person_name", details?.name);
          await setFieldValue(
            "emergency_contact_person_relation",
            details?.relationship,
          );
        }
      }
    })();
  }, [values]);
  return (
    <FormWrapperComponent title={"Family Information"}>
      <FieldArray
        name={"families"}
        render={({ push, remove }) => {
          return (
            <div className={"flex flex-col gap-5"}>
              {values?.families?.map((e, index) => {
                return (
                  <div
                    key={index}
                    className={"flex flex-col gap-3 border-b-[1px] pb-5"}
                  >
                    <div className={" grid grid-cols-3 gap-3 items-start"}>
                      {CheckStudentFormAccessObj?.haveFieldAccess(
                        FamilyInformationValuesEnum.NAME,
                      ) && (
                        <MyTextField
                          autoFocus
                          isRequired
                          inputSize={"sm"}
                          name={`families.${index}.name`}
                          label={"Name"}
                          placeholder={"eg: John Doe"}
                        />
                      )}
                      {CheckStudentFormAccessObj?.haveFieldAccess(
                        FamilyInformationValuesEnum.RELATIONSHIP,
                      ) && (
                        <MySelectField
                          isRequired
                          inputSize={"sm"}
                          option={{
                            selectOptions:
                              decodeInformationOptionsHandler(
                                relationshipOptions,
                              ),
                          }}
                          name={`families.${index}.relationship`}
                          label={"Relationship"}
                          placeholder={"eg: Software Developer "}
                        />
                      )}
                      {CheckStudentFormAccessObj?.haveFieldAccess(
                        FamilyInformationValuesEnum.CONTACT_NO,
                      ) && (
                        <MyTextField
                          isRequired
                          inputSize={"sm"}
                          name={`families.${index}.contact_no`}
                          label={"Contact"}
                          placeholder={"eg: 98********"}
                        />
                      )}
                      {CheckStudentFormAccessObj?.haveFieldAccess(
                        FamilyInformationValuesEnum.EMAIL,
                      ) && (
                        <MyTextField
                          inputSize={"sm"}
                          name={`families.${index}.email`}
                          label={"Email"}
                          placeholder={"eg: john@gamil.com"}
                        />
                      )}
                      <div
                        onClick={async () => {
                          await setFieldValue(
                            "indexForEmergencyContact",
                            values?.indexForEmergencyContact == index
                              ? undefined
                              : index,
                          );
                        }}
                        className={
                          "mt-7 text-[14px] flex items-center gap-2 cursor-pointer"
                        }
                      >
                        {values?.indexForEmergencyContact === index ? (
                          <CheckIcon className={"text-blue-500"} />
                        ) : (
                          <UnCheckIcon className={"text-gray-500"} />
                        )}
                        <span>Use this as emergency contact</span>
                      </div>
                    </div>
                    {/*<FormWrapperComponent subTitle={"Professional Information"}>*/}
                    {/*  <div className={"grid grid-cols-3 gap-3"}>*/}
                    {/*    {CheckStudentFormAccessObj?.haveFieldAccess(*/}
                    {/*      FamilyInformationValuesEnum.POSITION,*/}
                    {/*    ) && (*/}
                    {/*      <MyTextField*/}
                    {/*        inputSize={"sm"}*/}
                    {/*        name={`families.${index}.occupation.position`}*/}
                    {/*        label={"Position"}*/}
                    {/*        placeholder={"eg: Software Developer "}*/}
                    {/*      />*/}
                    {/*    )}*/}
                    {/*    {CheckStudentFormAccessObj?.haveFieldAccess(*/}
                    {/*      FamilyInformationValuesEnum.OFFICE_NAME,*/}
                    {/*    ) && (*/}
                    {/*      <MyTextField*/}
                    {/*        inputSize={"sm"}*/}
                    {/*        name={`families.${index}.occupation.office_name`}*/}
                    {/*        label={"Office Name"}*/}
                    {/*        placeholder={"eg: SMIS"}*/}
                    {/*      />*/}
                    {/*    )}*/}
                    {/*    {CheckStudentFormAccessObj?.haveFieldAccess(*/}
                    {/*      FamilyInformationValuesEnum.OFFICE_CONTACT_NO,*/}
                    {/*    ) && (*/}
                    {/*      <MyTextField*/}
                    {/*        inputSize={"sm"}*/}
                    {/*        name={`families.${index}.occupation.office_contact_no`}*/}
                    {/*        label={"Contact"}*/}
                    {/*        placeholder={"eg: 98********"}*/}
                    {/*      />*/}
                    {/*    )}*/}
                    {/*    {CheckStudentFormAccessObj?.haveFieldAccess(*/}
                    {/*      FamilyInformationValuesEnum.ADDRESS,*/}
                    {/*    ) && (*/}
                    {/*      <MyTextField*/}
                    {/*        inputSize={"sm"}*/}
                    {/*        name={`families.${index}.occupation.address`}*/}
                    {/*        label={"Address"}*/}
                    {/*        placeholder={"eg: Naxal, Kathmandu"}*/}
                    {/*      />*/}
                    {/*    )}*/}
                    {/*  </div>*/}
                    {/*</FormWrapperComponent>*/}
                    {/*{index !== 0 && (*/}
                    {index !== 0 && (
                      <div className={"flex items-start justify-start"}>
                        <MyButton
                          size={"md"}
                          name={"Delete"}
                          isOutline
                          colorType={"danger"}
                          iconType={IconTypeEnum.DELETE}
                          onClick={() => remove(index)}
                        />
                      </div>
                    )}
                    {/*)}*/}
                  </div>
                );
              })}
              <div>
                <MyButton
                  size={"md"}
                  isOutline
                  name={"Add More"}
                  onClick={() => {
                    push(StudentFormikValue.familyInitialValue());
                  }}
                  iconType={IconTypeEnum.ADD}
                />
              </div>
            </div>
          );
        }}
      />
    </FormWrapperComponent>
  );
}

export default AdditionalForm;
