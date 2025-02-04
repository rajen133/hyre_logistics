import {
  GradeInterface,
  GradeRoutineInterface,
  GradeSubjectInterface,
  LevelInterface,
  StreamInterface,
  WeekDayEnum,
} from "interfaces";
import * as yup from "yup";
import {
  AssignSubjectPayloadInterface,
  RoutineActivityInterface,
  RoutineActivityTypeEnum,
  RoutineFormInterface,
} from "./interfaces";
import { getWeekDayOptionHandler, GradeGroupFormik } from "utils";
import moment from "moment";

export const GradeFormikValue = {
  initialValues: (values?: Partial<GradeInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      code: values?.code || "",
      stream_ids: values?.stream_ids || [],
      level_ids: values?.level_ids || [],
      show_levels: values?.show_levels || 0,
      show_streams: values?.show_streams || 0,
      subject_wise_attendance: values?.subject_wise_attendance || 0,
    };
  },
  validationSchema: yup.object().shape({
    name: yup
      .string()
      .max(20, "Name should be less than 21 character long")
      .required("Name is required"),
    code: yup
      .string()
      .max(20, "Code should be less than 21 character long")
      .required("Code is required"),
  }),
};
export const LevelFormikValues = {
  initialValues: (values?: Partial<LevelInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      grades: values?.grades || [],
      priority: values?.priority,
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
  }),
};
export const StreamFormikValues = {
  initialValues: (values?: Partial<StreamInterface>) => {
    return {
      ...(values?.id ? { id: values?.id } : {}),
      name: values?.name || "",
      level_ids: values?.level_ids || [],
      priority: values?.priority,
    };
  },
  validationSchema: yup.object().shape({
    name: yup.string().required("Name is required"),
    level_ids: yup.array().min(1, "Level is required"),
  }),
};

export const AssignSubjectFormikValue = {
  subjectsInitialValues: (
    values?: Partial<GradeSubjectInterface>,
  ): GradeSubjectInterface => {
    return {
      subject_id: values?.subject_id,
      is_optional: values?.is_optional || 0,
      code: {
        th:
          typeof values?.code == "string"
            ? values?.code
            : values?.code?.th || "",
        pr:
          typeof values?.code == "string"
            ? values?.code
            : values?.code?.pr || "",
        cas:
          typeof values?.code == "string"
            ? values?.code
            : values?.code?.cas || "",
      },
      credit_hour: {
        th: values?.credit_hour?.th,
        pr: values?.credit_hour?.pr,
        cas: values?.credit_hour?.cas,
      },
      pass_marks: {
        th: values?.pass_marks?.th,
        pr: values?.pass_marks?.pr,
        cas: values?.pass_marks?.cas,
      },
      full_marks: {
        th: values?.full_marks?.th,
        pr: values?.full_marks?.pr,
        cas: values?.full_marks?.cas,
      },
    };
  },
  initialValues: (values?: Partial<AssignSubjectPayloadInterface>) => {
    return {
      ...GradeGroupFormik.initialValue(values),
      subjects:
        values?.subjects?.length > 0
          ? values?.subjects?.map(
              (e) => AssignSubjectFormikValue?.subjectsInitialValues(e),
            )
          : [],
      copy_previous_field: 1,
    };
  },
  validationSchema: yup.object().shape({
    grade_id: yup.string().required("Name is required"),
    year_id: yup.string().required("Year is required"),
    subjects: yup.array().of(
      yup.object().shape({
        subject_id: yup.string().required("Subject is required"),
        credit_hour: yup.object().shape({
          th: yup.number().min(0, "invalid"),
          pr: yup.number().min(0, "invalid"),
        }),
        pass_marks: yup.object().shape({
          th: yup.number().min(0, "invalid"),
          pr: yup.number().min(0, "invalid"),
        }),
        full_marks: yup.object().shape({
          th: yup.number().min(0, "invalid"),
          pr: yup.number().min(0, "invalid"),
        }),
      }),
    ),
  }),
};

export const AssignSectionFormikValue = {
  initialValues: (values?: GradeInterface) => {
    return {
      sections: values?.sections?.map((e) => e?.id),
    };
  },
};
export const ReplicateFormikValue = {
  initialValues: () => {
    return {
      from_year_id: "",
      from_grade_id: "",
      to_year_id: "",
      to_grade_id: "",
    };
  },
  validationSchema: yup.object().shape({
    from_year_id: yup.string().required("Year is required"),
    from_grade_id: yup.string().required("Grade is required"),
    to_year_id: yup.string().required("Year is required"),
    to_grade_id: yup.string().required("Grade is required"),
  }),
};

export const RoutineFormikValue = {
  activityRowValue: {
    type: "",
    start_time: "",
    end_time: "",
    assigned_to: "",
    subject_id: "",
    label: "",
  },
  initialValues: (
    values?: Partial<RoutineFormInterface>,
  ): Partial<RoutineFormInterface> => {
    return {
      ...GradeGroupFormik.initialValue(values),
      year_id: values?.year_id,
      apply_to_all_day: false,
      data:
        values?.data?.length > 0
          ? values?.data?.map((e) => {
              return {
                day: e?.day,
                activities: e?.activities?.map((e) => {
                  return {
                    ...e,
                  };
                }),
              };
            })
          : [],
    };
  },
  validationSchema: yup
    .object()
    .shape({
      grade_id: yup.string().required(" "),
      year_id: yup.string().required(" "),
      data: yup.array().of(
        yup.object().shape({
          day: yup.string().required(" "),
          activities: yup.array().of(
            yup.object().shape({
              type: yup.string().required(" "),
              subject_id: yup
                .string()
                .nullable()
                .nullable()
                .when((values, schema, options) => {
                  if (
                    options?.parent?.type === RoutineActivityTypeEnum.SUBJECT
                  ) {
                    return schema.required(" ");
                  }
                  return schema;
                }),
              label: yup
                .string()
                .nullable()
                .when((values, schema, options) => {
                  if (
                    options?.parent?.type === RoutineActivityTypeEnum.ACTIVITY
                  ) {
                    return schema.required(" ");
                  }
                  return schema;
                }),
              start_time: yup.string().required(" "),
              end_time: yup.string().required(" "),
            }),
          ),
        }),
      ),
    })
    .concat(GradeGroupFormik.validationSchema),
};

export function mapRoutinesToRoutineForm(
  routines: GradeRoutineInterface[],
  formDetails?: {
    year_id: string;
    grade_id: string;
    section_id: string;
  },
): Partial<RoutineFormInterface> {
  // Initialize the form structure with provided details
  const routineForm: Partial<RoutineFormInterface> = {
    year_id: formDetails?.year_id,
    grade_id: formDetails?.grade_id,
    section_id: formDetails?.section_id,
    apply_to_all_day: false,
    data: [],
  };

  // Object to group activities or subjects by day
  const activitiesByDay: Partial<
    Record<WeekDayEnum, RoutineActivityInterface[]>
  > = {};

  // Process each routine
  routines.forEach((routine) => {
    // Create an activity object based on the routine
    const activity = {
      type: routine.label
        ? RoutineActivityTypeEnum.ACTIVITY
        : RoutineActivityTypeEnum.SUBJECT,
      ...routine,
    };

    // Group activities by day
    if (activitiesByDay[routine.day]) {
      activitiesByDay[routine.day].push(activity);
    } else {
      activitiesByDay[routine.day] = [activity];
    }
  });

  // Map grouped activities to the form structure
  routineForm.data = Object.keys(activitiesByDay).map((day: string) => {
    return {
      day: day as WeekDayEnum,
      activities: activitiesByDay[day as WeekDayEnum],
    };
  });

  // Sort by week day.
  const sortedWeekDays = getWeekDayOptionHandler({ selectWeekDay: true }).map(
    (e) => e?.value,
  );

  routineForm.data = routineForm.data.sort((a, b) => {
    return sortedWeekDays.indexOf(a.day) - sortedWeekDays.indexOf(b.day);
  });

  return routineForm;
}
