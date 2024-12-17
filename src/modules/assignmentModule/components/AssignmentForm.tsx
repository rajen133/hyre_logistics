import React, { useContext } from "react";
import {
  MyCheckInput,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
  MyUploadFile,
} from "components";
import { OptionContext } from "context";
import { decodeGradeSubjectOptionsHandler } from "utils";
import { useFormikContext } from "formik";
import { useOptionHook } from "hooks";
import { AssignmentInterface } from "interfaces";
import { AD_BSForm, GradeGroupForm } from "contents";

function AssignmentForm() {
  const { values } = useFormikContext<AssignmentInterface>();
  const { gradeSubjectOptions, canSelectGradeRelated } = useOptionHook({
    fetchGradeSubject: true,
    year_id: values?.year_id,
    grade_id: values?.grade_id,
    stream_id: values?.stream_id,
    level_id: values?.level_id,
    shouldHaveLevelID: values?.shouldHaveLevelID,
    shouldHaveStreamID: values?.shouldHaveStreamID,
  });

  const {
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);

  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-3 items-start gap-5"}>
        <GradeGroupForm year={{ hide: true }} showLabel />
        <MySelectField
          option={{
            selectOptions: decodeGradeSubjectOptionsHandler(
              gradeSubjectOptions,
              subjectOptionsObject,
            ),
          }}
          disabled={!canSelectGradeRelated()}
          name={"subject_id"}
          label={"Subject"}
          isRequired
        />
        <MyTextField
          isRequired
          label={"Title"}
          name={"title"}
          placeholder={"eg: Research work "}
        />
        <MyTextField
          name={"point"}
          placeholder={"eg: 5"}
          label={"Point"}
          type={"number"}
          isNiceToHave
          abbreviation={"Weight of the assignment"}
        />{" "}
      </div>
      <div className={"grid grid-cols-3"}>
        <div className={"col-span-2"}>
          <MyTextAreaInput
            isNiceToHave
            label={"Description"}
            name={"description"}
          />
        </div>
      </div>
      <div className={"grid grid-cols-3 items-start gap-5"}>
        <AD_BSForm
          minDate={new Date()}
          isRequired
          name={"due_date"}
          label={"Due Date"}
        />
        <MyTextField
          isRequired
          name={"time"}
          placeholder={"eg: 3:50 AM"}
          label={"Time"}
          type={"time"}
        />
      </div>
      <div className={"grid grid-cols-3 items-start gap-5"}>
        <MyUploadFile documentType={"document"} name={"file"} label={"File"} />
        <MyTextField
          isNiceToHave
          name={"link"}
          abbreviation={"Link of resource or instructions."}
          placeholder={"eg: www.aa.com"}
          label={"Link"}
        />
      </div>
      <div className={"flex items-center gap-10"}>
        <MyCheckInput
          label={"Submit after Deadline"}
          name={"submit_after_deadline"}
        />
        <MyCheckInput label={"Is Compulsory"} name={"is_compulsory"} />
        <MyCheckInput label={"Send Notification"} name={"send_notification"} />
        <MyCheckInput
          label={"Allow publish to forum"}
          name={"allow_publish_to_forum"}
        />
      </div>
    </div>
  );
}

export default AssignmentForm;
