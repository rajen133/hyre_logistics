import React, { useContext } from "react";
import {
  FormWrapperComponent,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
} from "components";
import {
  decodeInformationOptionsHandler,
  getHealthStatusOptionsHandler,
} from "utils";
import { useAuthorizationHook, useOptionHook } from "hooks";
import {
  HealthValuesEnum,
  InformationEnum,
  RoleTypeEnum,
  StudentFormAttributeParentNameEnum,
} from "interfaces";
import { CheckStudentFormAccessClass } from "../helpers";
import { StudentContext } from "../context";

function AdditionalForm() {
  const { studentAttribute } = useContext(StudentContext);
  const { getInformationOptionHandler } = useOptionHook();
  const relationOptions = getInformationOptionHandler(InformationEnum.RELATION);
  const healthStatusOptions = getHealthStatusOptionsHandler();
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const CheckStudentFormAccessObj = new CheckStudentFormAccessClass(
    studentAttribute,
    isStudent,
    StudentFormAttributeParentNameEnum.HEALTH_AND_EMERGENCY_INFORMATION,
  );
  const haveEmergencyContactInformation =
    CheckStudentFormAccessObj?.haveFieldAccess(
      HealthValuesEnum.EMERGENCY_CONTACT_PERSON_NAME,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      HealthValuesEnum.EMERGENCY_CONTACT_PERSON_RELATION,
    ) ||
    CheckStudentFormAccessObj?.haveFieldAccess(
      HealthValuesEnum.EMERGENCY_CONTACT_PERSON_CONTACT_NO,
    );
  const haveHealthInformation =
    CheckStudentFormAccessObj?.haveFieldAccess(HealthValuesEnum.STATUS) ||
    CheckStudentFormAccessObj?.haveFieldAccess(HealthValuesEnum.DISEASE) ||
    CheckStudentFormAccessObj?.haveFieldAccess(HealthValuesEnum.MEDICATIONS) ||
    CheckStudentFormAccessObj?.haveFieldAccess(HealthValuesEnum.NOTES);
  return (
    <div className={"flex flex-col gap-3"}>
      {haveEmergencyContactInformation && (
        <FormWrapperComponent title={"Emergency Contact Information"}>
          <div className={"grid grid-cols-3 gap-3 items-start"}>
            {CheckStudentFormAccessObj?.haveFieldAccess(
              HealthValuesEnum.EMERGENCY_CONTACT_PERSON_NAME,
            ) && (
              <MyTextField
                isRequired
                autoFocus
                inputSize={"sm"}
                placeholder={"eg: John Doe"}
                label={"Name"}
                name={"emergency_contact_person_name"}
              />
            )}
            {CheckStudentFormAccessObj?.haveFieldAccess(
              HealthValuesEnum.EMERGENCY_CONTACT_PERSON_RELATION,
            ) && (
              <MySelectField
                isRequired
                inputSize={"sm"}
                option={{
                  selectOptions: decodeInformationOptionsHandler(
                    relationOptions,
                    "category",
                  ),
                }}
                label={"Relation"}
                name={"emergency_contact_person_relation"}
              />
            )}
            {CheckStudentFormAccessObj?.haveFieldAccess(
              HealthValuesEnum.EMERGENCY_CONTACT_PERSON_CONTACT_NO,
            ) && (
              <MyTextField
                isRequired
                inputSize={"sm"}
                placeholder={"eg: 977 "}
                label={"Contact No."}
                name={"emergency_contact_person_contact_no"}
              />
            )}
          </div>
        </FormWrapperComponent>
      )}
      {haveHealthInformation && (
        <FormWrapperComponent title={"Health"}>
          <div className={"flex flex-col gap-3"}>
            <div className={"grid grid-cols-3 items-start gap-3"}>
              {CheckStudentFormAccessObj?.haveFieldAccess(
                HealthValuesEnum.STATUS,
              ) && (
                <MySelectField
                  isRequired
                  inputSize={"sm"}
                  option={{
                    selectOptions: healthStatusOptions,
                  }}
                  label={"Status"}
                  name={"status"}
                />
              )}
              {CheckStudentFormAccessObj?.haveFieldAccess(
                HealthValuesEnum.DISEASE,
              ) && (
                <MySelectField
                  inputSize={"sm"}
                  isCreatable
                  label={"Diseases"}
                  option={{ selectOptions: [] }}
                  name={"disease"}
                />
              )}
              {CheckStudentFormAccessObj?.haveFieldAccess(
                HealthValuesEnum.MEDICATIONS,
              ) && (
                <MySelectField
                  inputSize={"sm"}
                  isCreatable
                  label={"Medications"}
                  option={{ selectOptions: [] }}
                  name={"medications"}
                />
              )}
            </div>
            {CheckStudentFormAccessObj?.haveFieldAccess(
              HealthValuesEnum.NOTES,
            ) && (
              <MyTextAreaInput
                style={{
                  maxHeight: 110,
                }}
                inputSize={"sm"}
                label={"Notes"}
                name={"notes"}
              />
            )}
          </div>
        </FormWrapperComponent>
      )}
    </div>
  );
}

export default AdditionalForm;
