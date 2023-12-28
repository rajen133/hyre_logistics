import React, { useContext, useEffect } from "react";
import {
  MyADDateField,
  MyCheckInput,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
  MyUploadFile,
} from "components";
import { OptionContext } from "context";
import {
  decodeGradeOptionsHandler,
  decodeSectionOptionsHandler,
  decodeSubjectOptionsHandler,
} from "utils";
import { useFormikContext } from "formik";
import {
  AssignmentInterface,
  ParamsStringEnum,
  SectionInterface,
  YearTypeEnum,
} from "interfaces";
import { useParams } from "react-router-dom";

function AssignmentForm() {
  const params = useParams<ParamsStringEnum>();
  const editID = params?.id;
  const { values, setFieldValue } = useFormikContext<AssignmentInterface>();
  const {
    options: { gradeOptions, subjectOptions, yearOptions },
  } = useContext(OptionContext);
  useEffect(() => {
    if (!values?.year_id && !editID) {
      let activeYear = yearOptions?.find(
        (e) => e?.year_type?.code === YearTypeEnum.ACADEMIC && e?.status == 1
      );
      setFieldValue("year_id", activeYear?.id, false);
    }
  }, [yearOptions]);
  const sectionOptions = (): SectionInterface[] => {
    if (values?.grade_id) {
      const sections = gradeOptions?.find(
        (e) => e?.id === values?.grade_id
      )?.sections;
      return sections;
    }
    return [];
  };
  return (
    <div className={"flex flex-col gap-5"}>
      <div className={"grid grid-cols-3 items-start gap-5"}>
        <MySelectField
          option={{
            selectOptions: decodeGradeOptionsHandler(gradeOptions),
            callbackHandler(value) {
              setFieldValue("section_id", "");
            },
          }}
          name={"grade_id"}
          label={"Grade"}
          isRequired
        />
        <MySelectField
          option={{
            selectOptions: decodeSectionOptionsHandler(sectionOptions()),
          }}
          disabled={!values?.grade_id}
          name={"section_id"}
          label={"Section"}
          isRequired
        />
        <MySelectField
          option={{
            selectOptions: decodeSubjectOptionsHandler(subjectOptions),
          }}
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
        <div className={"col-span-2"}>
          <MyTextAreaInput
            isNiceToHave
            label={"Description"}
            name={"description"}
          />
        </div>
      </div>
      <div className={"grid grid-cols-3 items-start gap-5"}>
        <MyADDateField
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
        <div className={"flex items-center gap-5 mt-10"}>
          <MyCheckInput
            label={"Submit after Deadline"}
            name={"submit_after_deadline"}
          />
          <MyCheckInput label={"Is Compulsory"} name={"is_compulsory"} />
        </div>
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
    </div>
  );
}

export default AssignmentForm;
