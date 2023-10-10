import React from "react";
import { FieldArray, useFormikContext } from "formik";
import {
  FormWrapperComponent,
  MyButton,
  MySelectField,
  MyTextField,
} from "components";
import { IconTypeEnum, InformationEnum, StudentInterface } from "interfaces";
import { StudentFormikValue } from "../helpers";
import { useOptionHook } from "hooks";
import { decodeInformationOptionsHandler } from "utils";

function AdditionalForm() {
  const { values } = useFormikContext<StudentInterface>();
  const { getInformationOptionHandler } = useOptionHook();
  const relationshipOptions = getInformationOptionHandler(
    InformationEnum["RELATION"]
  );
  return (
    <FormWrapperComponent title={"Family Information"}>
      <FieldArray
        name={"families"}
        render={({ push, remove }) => {
          return (
            <div className={"flex flex-col gap-3"}>
              {values?.families?.map((e, index) => {
                return (
                  <div
                    key={index}
                    className={"flex flex-col gap-3 border-b-2 pb-2"}
                  >
                    <div className={" grid grid-cols-3 gap-3 items-start"}>
                      <MyTextField
                        isRequired
                        inputSize={"sm"}
                        name={`families.${index}.name`}
                        label={"Name"}
                        placeholder={"eg: John Doe"}
                      />{" "}
                      <MyTextField
                        isRequired
                        inputSize={"sm"}
                        name={`families.${index}.email`}
                        label={"Email"}
                        placeholder={"eg: john@gamil.com"}
                      />
                      <MyTextField
                        isRequired
                        inputSize={"sm"}
                        name={`families.${index}.contact_no`}
                        label={"Contact"}
                        placeholder={"eg: 98********"}
                      />
                      <MySelectField
                        isRequired
                        inputSize={"sm"}
                        option={{
                          selectOptions:
                            decodeInformationOptionsHandler(
                              relationshipOptions
                            ),
                        }}
                        name={`families.${index}.relationship`}
                        label={"Relationship"}
                        placeholder={"eg: Software Developer "}
                      />
                    </div>
                    <FormWrapperComponent subTitle={"Occupation"}>
                      <div className={"grid grid-cols-3 gap-3"}>
                        <MyTextField
                          inputSize={"sm"}
                          name={`families.${index}.occupation.position`}
                          label={"Position"}
                          placeholder={"eg: Software Developer "}
                        />{" "}
                        <MyTextField
                          inputSize={"sm"}
                          name={`families.${index}.occupation.office_name`}
                          label={"Office Name"}
                          placeholder={"eg: SMIS"}
                        />{" "}
                        <MyTextField
                          inputSize={"sm"}
                          name={`families.${index}.occupation.office_contact_no`}
                          label={"Contact"}
                          placeholder={"eg: 98********"}
                        />
                        <MyTextField
                          inputSize={"sm"}
                          name={`families.${index}.occupation.address`}
                          label={"Address"}
                          placeholder={"eg: Naxal, Kathmandu"}
                        />
                      </div>
                    </FormWrapperComponent>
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
