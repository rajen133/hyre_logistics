import React, { useContext, useEffect } from "react";
import { useFormikContext, FieldArray } from "formik";
import {
  FormWrapperComponent,
  MyButton,
  MySelectField,
  MyTextField,
} from "components";
import { OptionContext } from "context";
import {
  decodeGradeOptionsHandler,
  decodeSubjectOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { AssignSubjectFormikValue } from "../helpers";
import { AssignSubjectPayloadInterface } from "../interfaces";
import { IconTypeEnum, SubjectInterface } from "interfaces";
import { GradeContext } from "../context";

function AssignSubjectForm() {
  const { values, setFieldValue } =
    useFormikContext<AssignSubjectPayloadInterface>();
  const {
    options: { yearOptions, gradeOptions },
  } = useContext(OptionContext);
  const {
    handlers: { getGradeSubjectsByYear },
  } = useContext(GradeContext);
  useEffect(() => {
    (async () => {
      try {
        if (values?.grade_id && values?.year_id) {
          const data = await getGradeSubjectsByYear(
            values?.grade_id,
            values?.year_id
          );
          if (data?.length > 0) {
            await setFieldValue(
              "subjects",
              data?.map((e) => {
                return AssignSubjectFormikValue.subjectsInitialValues({
                  ...e,
                  credit_hour:
                    typeof e?.credit_hour === "string"
                      ? JSON.parse(e?.credit_hour)
                      : e?.credit_hour,
                  full_marks:
                    typeof e?.full_marks === "string"
                      ? JSON.parse(e?.full_marks)
                      : e?.full_marks,
                  pass_marks:
                    typeof e?.pass_marks === "string"
                      ? JSON.parse(e?.pass_marks)
                      : e?.pass_marks,
                });
              })
            );
          } else {
            setFieldValue("subjects", []);
          }
        }
      } catch (err) {}
    })();
  }, [values?.grade_id, values?.year_id]);

  return (
    <>
      <div className={"grid grid-cols-4 gap-5 items-start"}>
        <MySelectField
          isClearable
          isRequired
          inputSize={"md"}
          label={"Grade"}
          name={"grade_id"}
          option={{
            selectOptions: decodeGradeOptionsHandler(gradeOptions),
          }}
        />
        <MySelectField
          isClearable
          isRequired
          inputSize={"md"}
          label={"Year"}
          name={"year_id"}
          option={{
            selectOptions: decodeYearOptionsHandler(yearOptions),
          }}
        />
      </div>
      {values?.year_id && values?.grade_id && (
        <FormWrapperComponent title={"Subjects"}>
          <FieldArray
            name={"subjects"}
            render={({ push, remove, insert }) => {
              return (
                <div className={"flex flex-col gap-2"}>
                  {values?.subjects?.map((e, index) => {
                    return (
                      <div
                        key={index}
                        className={"flex flex-col gap-5 border-b-2 pb-2"}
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
                          <MyButton
                            size={"md"}
                            name={"Duplicate"}
                            isOutline
                            colorType={"blue"}
                            iconType={IconTypeEnum.DUPLICATE}
                            onClick={() =>
                              insert(
                                index + 1,
                                AssignSubjectFormikValue.subjectsInitialValues({
                                  ...e,
                                  subject_id: "",
                                  code: "",
                                })
                              )
                            }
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
                        push(AssignSubjectFormikValue.subjectsInitialValues());
                      }}
                      iconType={IconTypeEnum.ADD}
                    />
                  </div>
                </div>
              );
            }}
          />
        </FormWrapperComponent>
      )}
    </>
  );
}

function SubjectFormComponent({ index }: { index: number }) {
  const { values, setFieldValue } =
    useFormikContext<AssignSubjectPayloadInterface>();
  const {
    options: { subjectOptions },
  } = useContext(OptionContext);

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
      []
    );
    return subjects;
  };
  const filterSubjectOptions = getRemainingSubjectOptionsHandler();
  return (
    <div className={"grid grid-cols-4 gap-2 items-start"}>
      <MySelectField
        isRequired
        inputSize={"sm"}
        isClearable
        option={{
          selectOptions: decodeSubjectOptionsHandler(filterSubjectOptions),
          defaultLabel: "Select subject",
          callbackHandler(value) {
            const res = filterSubjectOptions?.find((e) => e?.id === value);
            setFieldValue(`subjects.${index}.code`, res?.code ? res?.code : "");
          },
        }}
        name={`subjects.${index}.subject_id`}
        placeholder={"Subject"}
        label={"Subject"}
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
      <MyTextField
        inputSize={"sm"}
        disabled
        name={`subjects.${index}.code`}
        placeholder={"Code"}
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
    </div>
  );
}

export default AssignSubjectForm;
