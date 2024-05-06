import React, { useContext } from "react";
import { FieldArray, useFormikContext } from "formik";
import {
  FormWrapperComponent,
  MyButton,
  MySelectField,
  MyUploadFile,
} from "components";
import {
  DocumentValuesEnum,
  IconTypeEnum,
  InformationEnum,
  RoleTypeEnum,
  StudentFormAttributeParentNameEnum,
  StudentInterface,
} from "interfaces";
import { CheckStudentFormAccessClass, StudentFormikValue } from "../helpers";
import { useAuthorizationHook, useOptionHook } from "hooks";
import { StudentContext } from "../context";
import { decodeInformationOptionsHandler } from "utils";

function DocumentForm() {
  const { values } = useFormikContext<StudentInterface>();
  const { studentAttribute } = useContext(StudentContext);
  const { getInformationOptionHandler } = useOptionHook();
  const documentTypeOptions = getInformationOptionHandler(
    InformationEnum.DOCUMENT_TYPE,
  );
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const CheckStudentFormAccessObj = new CheckStudentFormAccessClass(
    studentAttribute,
    isStudent,
    StudentFormAttributeParentNameEnum.DOCUMENT,
  );
  return (
    <FormWrapperComponent title={"Documents"}>
      <FieldArray
        name={"documents"}
        render={({ push, remove }) => {
          return (
            <div className={"flex flex-col gap-4"}>
              {values?.documents?.map((e, index) => {
                return (
                  <div
                    key={index}
                    className={"flex flex-col gap-3 border-b-[1px] pb-2"}
                  >
                    <div className={" grid grid-cols-2 gap-2"}>
                      <div className={"flex flex-col gap-2"}>
                        {CheckStudentFormAccessObj?.haveFieldAccess(
                          DocumentValuesEnum.DOCUMENT_TYPE_ID,
                        ) && (
                          <MySelectField
                            isRequired
                            inputSize={"sm"}
                            name={`documents.${index}.document_type_id`}
                            label={"Document Category"}
                            option={{
                              selectOptions:
                                decodeInformationOptionsHandler(
                                  documentTypeOptions,
                                ),
                            }}
                          />
                        )}
                        {CheckStudentFormAccessObj?.haveFieldAccess(
                          DocumentValuesEnum.DOCUMENT,
                        ) && (
                          <MyUploadFile
                            inputSize={"sm"}
                            documentType={"document"}
                            name={`documents.${index}.document`}
                            label={"Documents"}
                          />
                        )}
                      </div>
                    </div>
                    {/*{index !== 0 && (*/}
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
                    push(StudentFormikValue.documentInitialValue());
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

export default DocumentForm;
