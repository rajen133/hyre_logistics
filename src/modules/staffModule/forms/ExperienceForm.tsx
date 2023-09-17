import React, { useContext } from "react";
import {
  FormWrapperComponent,
  MyButton,
  MySelectField,
  MyTextField,
  TableComponent,
} from "components";
import {
  IconTypeEnum,
  InformationEnum,
  StaffInterface,
  TableColumnInterface,
} from "interfaces";
import { FieldArray, useFormikContext } from "formik";
import { StaffFormikValue } from "../helpers";
import { OptionContext } from "../../../context";
import { useOptionHook } from "../../../hooks";
import {
  decodeInformationOptionsHandler,
  getHealthStatusOptionsHandler,
} from "../../../utils";

function ExperienceForm() {
  const { values } = useFormikContext<StaffInterface>();

  const { getInformationOptionHandler } = useOptionHook();
  const levelOptions = getInformationOptionHandler(InformationEnum.LEVEL);
  const rankOptions = getInformationOptionHandler(InformationEnum.RANK);
  const positionOptions = getInformationOptionHandler(InformationEnum.POSITION);
  function ExperienceTable({ removeHandler }): TableColumnInterface<any>[] {
    return [
      {
        title: "#",
        render(renderData, key) {
          return <span>{key + 1}.</span>;
        },
      },
      {
        title: "Organization",
        render(renderData, key) {
          return (
            <MyTextField
              inputSize={"sm"}
              placeholder={"eg: Orchid English School"}
              name={`professional_experiences.${key}.organization`}
            />
          );
        },
      },
      {
        title: "Level",
        render(renderData, key) {
          return (
            <MySelectField
              option={{
                selectOptions: decodeInformationOptionsHandler(levelOptions),
              }}
              inputSize={"sm"}
              placeholder={"eg: Teacher"}
              name={`professional_experiences.${key}.level_id`}
            />
          );
        },
      },
      {
        title: "Rank",
        render(renderData, key) {
          return (
            <MySelectField
              option={{
                selectOptions: decodeInformationOptionsHandler(rankOptions),
              }}
              inputSize={"sm"}
              placeholder={"eg: 2"}
              name={`professional_experiences.${key}.rank_id`}
            />
          );
        },
      },
      {
        title: "Position",
        render(renderData, key) {
          return (
            <MySelectField
              option={{
                selectOptions: decodeInformationOptionsHandler(levelOptions),
              }}
              inputSize={"sm"}
              name={`professional_experiences.${key}.position_id`}
            />
          );
        },
      },
      {
        title: "From",
        render(renderData, key) {
          return (
            <MyTextField
              type={"date"}
              inputSize={"sm"}
              name={`professional_experiences.${key}.from`}
            />
          );
        },
      },
      {
        title: "To",
        render(renderData, key) {
          return (
            <MyTextField
              type={"date"}
              inputSize={"sm"}
              name={`professional_experiences.${key}.to`}
            />
          );
        },
      },
      {
        title: "",
        render(renderData) {
          return (
            <MyButton
              size={"sm"}
              onClick={removeHandler}
              name={"Remove"}
              iconType={IconTypeEnum.DELETE}
              colorType={"danger"}
            />
          );
        },
      },
    ];
  }

  return (
    <div className={"flex flex-col gap-5"}>
      <FormWrapperComponent title={"Experience"}>
        <FieldArray
          name={"professional_experiences"}
          render={({ remove, push }) => {
            return (
              <div className={"flex flex-col gap-5"}>
                <TableComponent
                  column={ExperienceTable({ removeHandler: remove })}
                  dataSource={values?.professional_experiences}
                />
                <div>
                  <MyButton
                    name={"Add More"}
                    size={"sm"}
                    isOutline
                    onClick={() =>
                      push(StaffFormikValue.trainingInitialValue())
                    }
                    iconType={IconTypeEnum.ADD}
                  />
                </div>
              </div>
            );
          }}
        />
      </FormWrapperComponent>
    </div>
  );
}

export default ExperienceForm;
