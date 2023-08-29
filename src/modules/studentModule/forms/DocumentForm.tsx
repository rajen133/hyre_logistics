import React from "react";
import { FieldArray, useFormikContext } from "formik";
import {
  FormWrapperComponent,
  MyButton,
  MySelectField,
  MyUploadFile,
} from "components";
import { IconTypeEnum, InformationEnum, StudentInterface } from "interfaces";
import { StudentFormikValue } from "../helpers";
import { useOptionHook } from "../../../hooks";
import { decodeInformationOptionsHandler } from "../../../utils";

function DocumentForm() {
  const { values } = useFormikContext<StudentInterface>();
  const { getInformationOptionHandler } = useOptionHook();
  const documentTypeOptions = getInformationOptionHandler(
    InformationEnum.DOCUMENT_TYPE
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
                    className={"flex flex-col gap-3 border-b-2 pb-2"}
                  >
                    <div className={" grid grid-cols-2 gap-2"}>
                      <div className={"flex flex-col gap-2"}>
                        <MySelectField
                          isRequired
                          inputSize={"sm"}
                          name={`documents.${index}.document_type_id`}
                          label={"Type"}
                          option={{
                            selectOptions:
                              decodeInformationOptionsHandler(
                                documentTypeOptions
                              ),
                          }}
                        />
                        <MyUploadFile
                          isRequired
                          inputSize={"sm"}
                          documentType={"document"}
                          name={`documents.${index}.document`}
                          label={"Documents"}
                        />
                      </div>
                    </div>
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
