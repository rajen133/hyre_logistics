import React, { useContext, useEffect, useMemo, useState } from "react";

import { Form, Formik } from "formik";

import { AppContext, OptionContext } from "context";
import { decodeGradeExamOptionsHandler } from "utils";
import { AdmitCardTemplate } from "contents";
import { MySelectField } from "components";
import { useOptionHook } from "hooks";

function StudentAdmitCardTab() {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    optionObjects: {
      gradeOptionsObject,
      sectionOptionsObject,
      streamOptionsObject,
      examOptionsObject,
    },
  } = useContext(OptionContext);
  const { getGradeExamHandler, gradeExamOptions } = useOptionHook();
  const [exam_id, setExamId] = useState("");
  const grade_id = profileDetails?.entity?.current_grade_details?.grade_id;
  const year_id = profileDetails?.entity?.current_grade_details?.year_id;
  const stream_id = profileDetails?.entity?.current_grade_details?.stream_id;
  const level_id = profileDetails?.entity?.current_grade_details?.level_id;
  useEffect(() => {
    (async () => {
      if (grade_id) {
        await getGradeExamHandler(grade_id, year_id, {
          stream_id,
          level_id,
        });
      }
    })();
  }, [grade_id, stream_id, level_id]);
  const currentGrade = gradeOptionsObject[grade_id]?.name;
  const currentStream =
    streamOptionsObject[
      profileDetails?.entity?.current_grade_details?.stream_id
    ]?.name;
  const currentSection =
    sectionOptionsObject[
      profileDetails?.entity?.current_grade_details?.section_id
    ]?.name;
  const symbol_no = profileDetails?.entity?.current_grade_details?.symbol_no;
  const examDetails = useMemo(() => {
    return gradeExamOptions?.find((e) => e?.exam_id === exam_id);
  }, [gradeExamOptions, exam_id]);

  console.log(examOptionsObject[examDetails?.exam_id]?.name);

  return (
    <div className={"flex flex-col gap-5"}>
      <Formik initialValues={{ exam_id: "" }} onSubmit={() => {}}>
        <Form>
          <div className={"grid grid-cols-3"}>
            <MySelectField
              isRequired
              inputSize={"sm"}
              name={"exam_id"}
              label={"Exam"}
              option={{
                selectOptions: decodeGradeExamOptionsHandler(
                  gradeExamOptions,
                  examOptionsObject,
                ),
                callbackHandler(value) {
                  setExamId(value);
                },
              }}
            />
          </div>
        </Form>
      </Formik>
      {exam_id && (
        <AdmitCardTemplate
          stream={currentStream}
          section={currentSection}
          grade={currentGrade}
          symbol_no={symbol_no}
          exam_name={examOptionsObject[examDetails?.exam_id]?.name}
          student_name={profileDetails?.name}
        />
      )}
    </div>
  );
}

export default StudentAdmitCardTab;
