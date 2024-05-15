import React, { useContext } from "react";
import { FieldArray, useFormikContext } from "formik";
import {
  FormWrapperComponent,
  MyButton,
  MyCheckInput,
  MySelectField,
  MyTextField,
} from "components";
import { decodeSubjectOptionsHandler } from "utils";
import { AppContext, OptionContext } from "context";
import { IconTypeEnum, MarkCategoryEnum, SubjectInterface } from "interfaces";

import { AssignSubjectFormikValue } from "../helpers";
import { AssignSubjectPayloadInterface } from "../interfaces";

function AssignSubjectForm() {
  const { values } = useFormikContext<AssignSubjectPayloadInterface>();
  return (
    <>
      <FormWrapperComponent
        title={"Subjects"}
        rightChildren={
          <MyCheckInput
            inputSize={"sm"}
            name={"copy_previous_field"}
            label={"Copy the Previous field"}
          />
        }
      >
        <FieldArray
          name={"subjects"}
          render={({ push, remove }) => {
            return (
              <div className={"flex flex-col gap-2 "}>
                {values?.subjects?.map((e, index) => {
                  return (
                    <div
                      key={index}
                      className={"flex flex-col gap-5 border-b-[1px] pb-2"}
                    >
                      <SubjectFormComponent index={index} />
                      <div className={"flex items-start justify-start gap-2"}>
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
                      push(
                        AssignSubjectFormikValue.subjectsInitialValues({
                          ...(values?.subjects?.length > 0
                            ? values?.subjects[0]
                            : {}),
                          subject_id: "",
                          code: {
                            th: "",
                            cas: "",
                            pr: "",
                          },
                        }),
                      );
                    }}
                    iconType={IconTypeEnum.ADD}
                  />
                </div>
              </div>
            );
          }}
        />
      </FormWrapperComponent>
    </>
  );
}

function SubjectFormComponent({ index }: { index: number }) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const { values, setFieldValue } =
    useFormikContext<AssignSubjectPayloadInterface>();
  const {
    options: { subjectOptions },
  } = useContext(OptionContext);
  const haveThCategory = profileDetails?.preference?.marks_category?.includes(
    MarkCategoryEnum.THEORY,
  );
  const havePrCategory = profileDetails?.preference?.marks_category?.includes(
    MarkCategoryEnum.PRACTICAL,
  );
  const haveCasCategory = profileDetails?.preference?.marks_category?.includes(
    MarkCategoryEnum.CAS,
  );

  const getRemainingSubjectOptionsHandler = (): SubjectInterface[] => {
    const subjects: SubjectInterface[] = subjectOptions?.reduce(
      (acc, current) => {
        const valuesItems = values?.subjects;
        const isUsed = valuesItems?.find((e) => e?.subject_id === current?.id);
        if (
          !isUsed ||
          values?.subjects[index]?.subject_id === isUsed?.subject_id
        ) {
          acc?.push(current);
        }

        return acc;
      },
      [],
    );
    return subjects;
  };
  const filterSubjectOptions = getRemainingSubjectOptionsHandler();
  return (
    <div className={"flex flex-col gap-2"}>
      <div className={"grid grid-cols-4 gap-2 items-center"}>
        <MySelectField
          isRequired
          inputSize={"sm"}
          isClearable
          option={{
            selectOptions: decodeSubjectOptionsHandler(filterSubjectOptions),
            defaultLabel: "Select subject",
            callbackHandler(value) {
              const res = filterSubjectOptions?.find((e) => e?.id === value);
              havePrCategory &&
                setFieldValue(
                  `subjects.${index}.code.pr`,
                  res?.code ? res?.code : "",
                );
              haveThCategory &&
                setFieldValue(
                  `subjects.${index}.code.th`,
                  res?.code ? res?.code : "",
                );
              haveCasCategory &&
                setFieldValue(
                  `subjects.${index}.code.cas`,
                  res?.code ? res?.code : "",
                );
            },
          }}
          name={`subjects.${index}.subject_id`}
          placeholder={"Subject"}
          label={"Subject"}
        />
        <div className={"mt-5"}>
          <MyCheckInput
            inputSize={"sm"}
            label={"Optional"}
            name={`subjects.${index}.is_optional`}
          />
        </div>
      </div>
      <div className={"grid grid-cols-4 gap-2 items-start"}>
        {haveThCategory && (
          <>
            <MyTextField
              inputSize={"sm"}
              name={`subjects.${index}.code.th`}
              placeholder={"Code"}
              abbreviation={"TH"}
              label={"Code"}
            />{" "}
            <MyTextField
              inputSize={"sm"}
              name={`subjects.${index}.credit_hour.th`}
              type={"number"}
              placeholder={"Credit Hour (TH)"}
              label={"Credit Hour"}
              abbreviation={"TH"}
            />
            <MyTextField
              inputSize={"sm"}
              name={`subjects.${index}.full_marks.th`}
              type={"number"}
              placeholder={"Full Marks (TH)"}
              label={"Full Marks"}
              abbreviation={"TH"}
            />
            <MyTextField
              inputSize={"sm"}
              type={"number"}
              name={`subjects.${index}.pass_marks.th`}
              placeholder={"Pass Marks (TH)"}
              label={"Pass Marks"}
              abbreviation={"TH"}
            />
          </>
        )}
        {havePrCategory && (
          <>
            <MyTextField
              inputSize={"sm"}
              name={`subjects.${index}.code.pr`}
              placeholder={"Code"}
              abbreviation={"PR"}
              label={"Code"}
            />
            <MyTextField
              inputSize={"sm"}
              type={"number"}
              name={`subjects.${index}.credit_hour.pr`}
              placeholder={"Credit Hour (PR)"}
              label={"Credit Hour"}
              abbreviation={"PR"}
            />
            <MyTextField
              inputSize={"sm"}
              type={"number"}
              name={`subjects.${index}.full_marks.pr`}
              placeholder={"Full Marks (PR)"}
              label={"Full Marks"}
              abbreviation={"PR"}
            />
            <MyTextField
              inputSize={"sm"}
              type={"number"}
              name={`subjects.${index}.pass_marks.pr`}
              placeholder={"Pass Marks (PR)"}
              label={"Pass Marks"}
              abbreviation={"PR"}
            />
          </>
        )}
        {haveCasCategory && (
          <>
            <MyTextField
              inputSize={"sm"}
              name={`subjects.${index}.code.cas`}
              placeholder={"Code"}
              abbreviation={"CAS"}
              label={"Code"}
            />
            <MyTextField
              inputSize={"sm"}
              type={"number"}
              name={`subjects.${index}.credit_hour.cas`}
              placeholder={"Credit Hour (CAS)"}
              label={"Credit Hour"}
              abbreviation={"CAS"}
            />
            <MyTextField
              inputSize={"sm"}
              type={"number"}
              name={`subjects.${index}.full_marks.cas`}
              placeholder={"Full Marks (CAS)"}
              label={"Full Marks"}
              abbreviation={"CAS"}
            />
            <MyTextField
              inputSize={"sm"}
              type={"number"}
              name={`subjects.${index}.pass_marks.cas`}
              placeholder={"Pass Marks (CAS)"}
              label={"Pass Marks"}
              abbreviation={"CAS"}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default AssignSubjectForm;
