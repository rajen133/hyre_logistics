import React, { useContext, useEffect, useMemo, useState } from "react";

import { PageTemplate } from "templates";
import {
  FilterComponent,
  FormSubmitButtonsComponent,
  MyCheckInput,
  MySelectField,
  MyTextField,
} from "components";
import { GradeGroupForm } from "contents";
import { GradeGroupFormik } from "utils";
import { Form, Formik, useFormikContext } from "formik";
import { GradeGroupFormFieldInterface, StudentInterface } from "interfaces";

import { StudentContext } from "../context";
import {
  AssignStudentRollFormikValues,
  generateRollNumberHandler,
} from "../helpers";
import { AssignRollNumberForm } from "../components";
import { AssignStudentDetailsFormInterface } from "../interfaces";
import { useOptionHook } from "hooks";

function AssignStudentRollNumberPage() {
  const [isLoading, setLoading] = useState(false);
  const {
    handlers: { assignRollNumberHandler, getStudentsHandler },
  } = useContext(StudentContext);
  const [selectedQuery, setSelectedQuery] = useState<
    Partial<GradeGroupFormFieldInterface>
  >({});

  const updateTypeOptions = [
    {
      label: "Upgrade Grade",
      value: "upgrade_grade",
    },
    {
      label: "Upgrade House",
      value: "upgrade_house",
    },
    {
      label: "Assign Roll Number",
      value: "assign_roll_number",
    },
  ];
  const onFilterHandler = async (values: any) => {
    if (!values?.year_id && !values?.grade_id) return;
    setLoading(true);
    await getStudentsHandler(values);
    setSelectedQuery(values);
    setLoading(false);
  };
  const formInitialValues = useMemo(() => {
    return AssignStudentRollFormikValues.initialValues({
      ...selectedQuery,
    });
  }, [selectedQuery]);
  const assignRollNumberSubmitHandler = (formikValues) => {
    let values: AssignStudentDetailsFormInterface = { ...formikValues };
    let payload = [];
    values?.students?.forEach((e) => {
      e?.shouldHaveStreamID && delete e.shouldHaveStreamID;
      e?.shouldHaveLevelID && delete e.shouldHaveLevelID;
      e?.shouldHaveSectionID && delete e.shouldHaveSectionID;

      if (values?.type === "assign_roll_number") {
        if (!e?.roll_no) return;
        payload.push({
          student_id: e?.id,
          roll_no: e?.roll_no,
          ...GradeGroupFormik.initialValue(values),
        });
      } else if (values?.type === "upgrade_house") {
        if (!e?.house_id) return;
        payload.push({
          student_id: e?.id,
          house_id: e?.house_id,
          ...GradeGroupFormik.initialValue(values),
        });
      } else if (values?.type === "upgrade_grade") {
        payload.push({
          student_id: e?.id,
          ...GradeGroupFormik.initialValue(values),
        });
      }
    });
    assignRollNumberHandler(
      { data: payload },
      {
        onSuccess() {},
      },
    );
  };

  return (
    <PageTemplate
      title={"Assign Roll Number"}
      breadcrumb={[
        {
          name: "Student",
        },
      ]}
    >
      <FilterComponent
        inputFields={{
          haveGradeGroupFilter: true,
          haveYearFilter: true,
        }}
        submitValidation={{
          isYearRequired: true,
          isGradeRequired: true,
        }}
        configuration={{
          doSubmitOnChange: true,
          inputNumberColumns: 6,
          showInLineFilterButton: true,
          hideSubmitValuesInQuery: true,
          onSubmitHandler: onFilterHandler,
        }}
      />

      <Formik
        enableReinitialize
        initialValues={formInitialValues}
        validationSchema={AssignStudentRollFormikValues.validationSchema}
        onSubmit={assignRollNumberSubmitHandler}
      >
        {({ values }) => {
          return (
            <Form className={"flex flex-col gap-5"}>
              {isLoading && (
                <div className={"text-center text-gray-500 text-[14px] mt-5"}>
                  Loading...
                </div>
              )}

              <FormChangeListener />
              {!isLoading && values?.students?.length > 0 && (
                <>
                  <div
                    className={
                      "flex justify-between items-end mt-4 pt-4 border-t-[1px]"
                    }
                  >
                    <div className={"flex items-center gap-2"}>
                      <div className={"w-[200px]"}>
                        <MySelectField
                          isClearable={true}
                          option={{
                            selectOptions: updateTypeOptions,
                          }}
                          label={"Type"}
                          name={"type"}
                          inputSize={"sm"}
                        />
                      </div>
                      {values?.autoGenerateRollNo &&
                      values?.type == "assign_roll_number" ? (
                        <MyTextField
                          label={"Prefix"}
                          inputSize={"sm"}
                          name={"prefix"}
                          placeholder={"eg: CA"}
                        />
                      ) : (
                        <></>
                      )}
                    </div>
                    {values?.type === "assign_roll_number" && (
                      <MyCheckInput
                        inputSize={"sm"}
                        name={"autoGenerateRollNo"}
                        label={"Auto generate roll no."}
                      />
                    )}{" "}
                    {values?.type === "upgrade_grade" && (
                      <div className={"flex  gap-2"}>
                        <span className={"mt-7 text-gray-400 text-[14px]"}>
                          Upgrade To:{" "}
                        </span>
                        <div className={"flex items-start gap-2"}>
                          <GradeGroupForm
                            showLabel
                            prefixName={`to.`}
                            inputSize={"sm"}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  <AssignRollNumberForm />
                  <FormSubmitButtonsComponent />
                </>
              )}
            </Form>
          );
        }}
      </Formik>
    </PageTemplate>
  );
}
function FormChangeListener() {
  const { values, setFieldValue } =
    useFormikContext<AssignStudentDetailsFormInterface>();
  const { students } = useContext(StudentContext);
  const setStudentFields = async () => {
    if (!values?.year_id || !values?.grade_id) {
      await setFieldValue("students", []);
      return;
    }
    let studentPayload = students
      ?.sort((a, b) => a?.first_name?.localeCompare(b?.first_name))
      ?.map((e) => AssignStudentRollFormikValues.studentFieldInitialValues(e));
    await setFieldValue("students", studentPayload);
  };
  const upgradeGradeHandler = async () => {
    if (values?.type !== "upgrade_grade") return;
    let students = [...values?.students];
    students = students?.map((e) => {
      return {
        ...e,
        year_id: values?.to?.year_id,
        grade_id: values?.to?.grade_id,
        level_id: values?.to?.level_id,
        stream_id: values?.to?.stream_id,
        section_id: values?.to?.section_id,
      };
    });

    await setFieldValue("students", students);
  };
  const setRollNumberHandler = async () => {
    if (
      values?.autoGenerateRollNo &&
      values?.type === "assign_roll_number" &&
      values?.students?.length > 0
    ) {
      let tempStudents: StudentInterface[] = [...values?.students];
      tempStudents = tempStudents?.map((e, key) => {
        const newRollNumber = generateRollNumberHandler(
          1,
          tempStudents?.length,
          key + 1,
          values?.prefix || null,
        );
        return {
          ...e,
          roll_no: newRollNumber,
        };
      });
      await setFieldValue("students", tempStudents || []);
    }
  };
  useEffect(() => {
    (async () => {
      await setStudentFields();
    })();
  }, [
    values?.grade_id,
    values?.year_id,
    values?.section_id,
    values?.stream_id,
    values?.level_id,
    values?.type,
  ]);
  useEffect(() => {
    (async () => {
      await upgradeGradeHandler();
    })();
  }, [
    values?.to?.grade_id,
    values?.to?.year_id,
    values?.to?.section_id,
    values?.to?.stream_id,
    values?.to?.level_id,
    values?.type,
  ]);

  useEffect(() => {
    (async () => {
      await setRollNumberHandler();
    })();
  }, [values?.autoGenerateRollNo, values?.prefix, values?.type]);
  return <></>;
}

export default AssignStudentRollNumberPage;
