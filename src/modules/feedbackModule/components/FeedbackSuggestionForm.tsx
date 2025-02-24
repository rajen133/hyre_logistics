import React, { useContext, useMemo } from "react";
import {
  MyCheckInput,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
} from "components";
import { OptionContext } from "context";
import {
  FeedbackSuggestionTypeEnum,
  FeedbackSuggestionInterface,
  GradeRoutineInterface,
  IconTypeEnum,
} from "interfaces";
import { useFormikContext } from "formik";

function FeedbackSuggestionForm() {
  const {
    options: { gradeRoutineOptions },
    optionObjects: { usersEntityIdOptionsObject, subjectOptionsObject },
  } = useContext(OptionContext);
  const { values } = useFormikContext<FeedbackSuggestionInterface>();
  console.log(gradeRoutineOptions);

  const routineStaffOptions = useMemo(() => {
    return gradeRoutineOptions?.reduce(
      (previousValue: GradeRoutineInterface[], currentValue) => {
        // check if staff already selected
        if (
          !previousValue.some(
            (e) => e?.assigned_to === currentValue?.assigned_to,
          ) &&
          currentValue?.assigned_to
        ) {
          previousValue.push(currentValue);
        }
        return previousValue;
      },
      [],
    );
  }, [gradeRoutineOptions]);

  const staffSubjectActivityOptions = useMemo(() => {
    if (!values?.suggestion?.staff_id)
      return {
        subjects: [],
        activities: [],
      };

    const staffSubjectActivity = gradeRoutineOptions?.filter(
      (e) => e?.assigned_to === values?.suggestion?.staff_id,
    );

    const subjects = staffSubjectActivity?.reduce(
      (previousValue: GradeRoutineInterface[], currentValue) => {
        // only add unique subject of selected staff;
        if (
          !previousValue?.some((e) => e?.subject_id == currentValue?.subject_id)
        ) {
          previousValue.push(currentValue);
        }
        return previousValue;
      },
      [],
    );
    const activities = staffSubjectActivity?.reduce(
      (previousValue: GradeRoutineInterface[], currentValue) => {
        // only add unique activity of selected staff;
        if (
          currentValue?.label &&
          !previousValue?.some((e) => e?.label == currentValue?.label)
        ) {
          previousValue.push(currentValue);
        }
        return previousValue;
      },
      [],
    );
    return {
      subjects,
      activities,
    };
  }, [gradeRoutineOptions, values?.suggestion?.staff_id]);

  return (
    <div className={"flex flex-col gap-4"}>
      <div className={"grid grid-cols-2 items-start gap-5"}>
        <div className={"flex items-center gap-5"}>
          <MyCheckInput
            defaultValue={FeedbackSuggestionTypeEnum.SUGGESTION}
            name={"type"}
            iconType={IconTypeEnum.RADIO}
            label={"Suggestion"}
          />
          <MyCheckInput
            defaultValue={FeedbackSuggestionTypeEnum.ACADEMIC_FEEDBACK}
            name={"type"}
            iconType={IconTypeEnum.RADIO}
            label={"Academic Feedback"}
          />
        </div>
      </div>
      {values?.type === FeedbackSuggestionTypeEnum.ACADEMIC_FEEDBACK && (
        <div className={"grid grid-cols-3 gap-5"}>
          <MySelectField
            isRequired
            label={"Staff"}
            option={{
              selectOptions: routineStaffOptions?.map((e) => {
                return {
                  label: usersEntityIdOptionsObject?.[e?.assigned_to]?.name,
                  value: e?.assigned_to,
                };
              }),
            }}
            name={"suggestion.staff_id"}
          />
          {staffSubjectActivityOptions?.subjects?.length > 0 && (
            <MySelectField
              label={"Subject"}
              option={{
                selectOptions: staffSubjectActivityOptions?.subjects.map(
                  (e) => ({
                    label: subjectOptionsObject?.[e?.subject_id]?.name,
                    value: e?.subject_id,
                  }),
                ),
              }}
              name={"suggestion.subject_id"}
            />
          )}
          {staffSubjectActivityOptions?.activities?.length > 0 && (
            <MySelectField
              label={"Activity"}
              option={{
                selectOptions: staffSubjectActivityOptions?.activities.map(
                  (e) => ({
                    label: e?.label,
                    value: e?.label,
                  }),
                ),
              }}
              name={"suggestion.activity"}
            />
          )}
        </div>
      )}
      <div className={"grid grid-cols-2 gap-5"}>
        <MyTextField
          isRequired
          label={"Title"}
          placeholder={"Title of your suggestion or feedback"}
          name={"suggestion.title"}
        />
      </div>
      <div className={"grid grid-cols-2 gap-5"}>
        <MyTextAreaInput
          isRequired
          label={"Description"}
          name={"suggestion.description"}
        />
      </div>
      <div className={"grid grid-cols-2 items-start gap-5"}>
        <div className={"flex items-center gap-5"}>
          <MyCheckInput name={"maintain_anonymity"} label={"Anonymity"} />
          <MyCheckInput name={"listable_to_admin"} label={"Visible to Admin"} />
          <MyCheckInput name={"listable_to_receiver"} label={"Confidential"} />
        </div>
      </div>
    </div>
  );
}

export default FeedbackSuggestionForm;
