import React from "react";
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
import { useOptionHook } from "hooks";
import { InformationEnum } from "interfaces";

function AdditionalForm() {
  const { getInformationOptionHandler } = useOptionHook();
  const relationOptions = getInformationOptionHandler(InformationEnum.RELATION);
  const healthStatusOptions = getHealthStatusOptionsHandler();
  return (
    <div className={"flex flex-col gap-3"}>
      <FormWrapperComponent title={"Emergency Contact Details"}>
        <div className={"grid grid-cols-3 gap-3 items-start"}>
          <MyTextField
            isRequired
            inputSize={"sm"}
            placeholder={"eg: John Doe"}
            label={"Name"}
            name={"emergency_contact_person_name"}
          />
          <MySelectField
            isRequired
            inputSize={"sm"}
            option={{
              selectOptions: decodeInformationOptionsHandler(
                relationOptions,
                "category"
              ),
            }}
            label={"Relation"}
            name={"emergency_contact_person_relation"}
          />
          <MyTextField
            isRequired
            inputSize={"sm"}
            placeholder={"eg: +977 "}
            label={"Contact Number"}
            name={"emergency_contact_person_contact_no"}
          />
        </div>
      </FormWrapperComponent>
      <FormWrapperComponent title={"Health"}>
        <div className={"flex flex-col gap-3"}>
          <div className={"grid grid-cols-3"}>
            <div className={"flex flex-col gap-3"}>
              <MySelectField
                inputSize={"sm"}
                option={{
                  selectOptions: healthStatusOptions,
                }}
                label={"Status"}
                name={"status"}
              />
              <MySelectField
                inputSize={"sm"}
                isCreatable
                label={"Diseases"}
                option={{ selectOptions: [] }}
                name={"disease"}
              />
              <MySelectField
                inputSize={"sm"}
                isCreatable
                label={"Medications"}
                option={{ selectOptions: [] }}
                name={"medications"}
              />
            </div>
          </div>

          <MyTextAreaInput
            style={{
              maxHeight: 110,
            }}
            inputSize={"sm"}
            label={"Notes"}
            name={"notes"}
          />
        </div>
      </FormWrapperComponent>
    </div>
  );
}

export default AdditionalForm;
