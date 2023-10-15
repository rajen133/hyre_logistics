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
import { useOptionHook } from "hooks";
import {
  decodeInformationOptionsHandler,
  decodeSubjectOptionsHandler,
} from "utils";

import { StaffFormikValue } from "../helpers";
import { OptionContext } from "context";

function QualificationForm() {
  const { values } = useFormikContext<StaffInterface>();
  const { getInformationOptionHandler } = useOptionHook();
  const {
    options: { subjectOptions },
  } = useContext(OptionContext);
  const qualificationOptions = getInformationOptionHandler(
    InformationEnum.QUALIFICATION
  );
  const trainingTypeOptions = getInformationOptionHandler(
    InformationEnum["TRAINING-TYPE"]
  );
  const divisionOptions = getInformationOptionHandler(
    InformationEnum["QUALIFICATION_DIVISION"]
  );
  const streamOptions = getInformationOptionHandler(InformationEnum["STREAM"]);
  function QualificationTable({ removeHandler }): TableColumnInterface<any>[] {
    return [
      {
        title: "S.N",
        render(renderData, key) {
          return <span>{key + 1}.</span>;
        },
      },
      {
        title: "Qualification",
        render(renderData, key) {
          return (
            <MySelectField
              option={{
                selectOptions:
                  decodeInformationOptionsHandler(qualificationOptions),
              }}
              inputSize={"sm"}
              placeholder={"eg: +2"}
              name={`qualifications.${key}.qualification`}
            />
          );
        },
      },
      {
        title: "Board/University",
        render(renderData, key) {
          return (
            <MyTextField
              inputSize={"sm"}
              placeholder={"eg: NEB"}
              name={`qualifications.${key}.university_or_board`}
            />
          );
        },
      },
      {
        title: "Passed Year",
        render(renderData, key) {
          return (
            <MyTextField
              inputSize={"sm"}
              placeholder={"eg: 2074"}
              type={"number"}
              name={`qualifications.${key}.passed_year`}
            />
          );
        },
      },
      {
        title: "Stream",
        render(renderData, key) {
          return (
            <MySelectField
              option={{
                selectOptions: decodeInformationOptionsHandler(streamOptions),
              }}
              inputSize={"sm"}
              name={`qualifications.${key}.stream`}
            />
          );
        },
      },
      {
        title: "Division",
        render(renderData, key) {
          return (
            <MySelectField
              option={{
                selectOptions: decodeInformationOptionsHandler(
                  divisionOptions,
                  "category"
                ),
              }}
              inputSize={"sm"}
              name={`qualifications.${key}.division`}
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
              name={"Delete"}
              isOutline
              iconType={IconTypeEnum.DELETE}
              colorType={"danger"}
            />
          );
        },
      },
    ];
  }
  function TrainingTable({ removeHandler }): TableColumnInterface<any>[] {
    return [
      {
        title: "S.N",
        render(renderData, key) {
          return <span>{key + 1}.</span>;
        },
      },
      {
        title: "Organizer",
        render(renderData, key) {
          return (
            <MyTextField
              inputSize={"sm"}
              placeholder={"eg: School"}
              name={`trainings.${key}.organizer`}
            />
          );
        },
      },
      {
        title: "Training Type",
        render(renderData, key) {
          return (
            <MySelectField
              option={{
                selectOptions:
                  decodeInformationOptionsHandler(trainingTypeOptions),
              }}
              inputSize={"sm"}
              placeholder={"eg: Communication"}
              name={`trainings.${key}.training_type`}
            />
          );
        },
      },
      {
        title: "Year",
        render(renderData, key) {
          return (
            <MyTextField
              inputSize={"sm"}
              placeholder={"YYYY"}
              type={"number"}
              name={`trainings.${key}.training_year`}
            />
          );
        },
      },
      {
        title: "Subject",
        render(renderData, key) {
          return (
            <MySelectField
              option={{
                selectOptions: decodeSubjectOptionsHandler(subjectOptions),
              }}
              inputSize={"sm"}
              name={`trainings.${key}.subject_id`}
            />
          );
        },
      },
      {
        title: "Duration",
        render(renderData, key) {
          return (
            <MyTextField
              inputSize={"sm"}
              placeholder={"eg: 1 day"}
              type={"number"}
              name={`trainings.${key}.duration`}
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
              name={`trainings.${key}.from`}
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
              name={`trainings.${key}.to`}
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
              name={"Delete"}
              isOutline
              iconType={IconTypeEnum.DELETE}
              colorType={"danger"}
            />
          );
        },
      },
    ];
  }

  return (
    <div className={"flex flex-col gap-5 overflow-x-scroll"}>
      <FormWrapperComponent title={"Qualifications"}>
        <FieldArray
          name={"qualifications"}
          render={({ remove, push }) => {
            return (
              <div className={"flex flex-col gap-5 overflow-x-scroll"}>
                <TableComponent
                  column={QualificationTable({ removeHandler: remove })}
                  dataSource={values?.qualifications}
                />
                <div>
                  <MyButton
                    name={"Add More"}
                    size={"sm"}
                    isOutline
                    onClick={() =>
                      push(StaffFormikValue.qualificationsInitialValue())
                    }
                    iconType={IconTypeEnum.ADD}
                  />
                </div>
              </div>
            );
          }}
        />
      </FormWrapperComponent>
      <FormWrapperComponent title={"Trainings"}>
        <FieldArray
          name={"trainings"}
          render={({ remove, push }) => {
            return (
              <div className={"flex flex-col gap-5 overflow-x-scroll"}>
                <TableComponent
                  column={TrainingTable({ removeHandler: remove })}
                  dataSource={values?.trainings}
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

export default QualificationForm;
