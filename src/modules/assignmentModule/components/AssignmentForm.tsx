import React, { useContext } from "react";
import {
  FormWrapperComponent,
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
  decodeYearOptionsHandler,
} from "utils";
import { useFormikContext } from "formik";
import { AssignmentInterface, SectionInterface } from "interfaces";

function AssignmentForm() {
  const { values, setFieldValue } = useFormikContext<AssignmentInterface>();
  const {
    options: { gradeOptions, subjectOptions, yearOptions },
  } = useContext(OptionContext);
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
    <div className={"grid grid-cols-12 gap-10"}>
      <div className={"col-span-7 "}>
        <div className={"flex flex-col gap-3 bg-white p-5 rounded-md"}>
          <MyTextField
            isRequired
            label={"Topic"}
            name={"title"}
            placeholder={"eg: Assignment "}
          />
          <MyTextAreaInput
            isRequired
            label={"Description"}
            name={"description"}
          />
          <FormWrapperComponent title={"Attachments"}>
            <MyUploadFile documentType={"document"} name={"document"} />
          </FormWrapperComponent>
        </div>
      </div>
      <div className={"col-span-5"}>
        <div className={"bg-white px-5 rounded-md"}>
          <FormWrapperComponent title={"For"}>
            <div className={"flex flex-col gap-3"}>
              <MySelectField
                option={{
                  selectOptions: decodeYearOptionsHandler(yearOptions),
                }}
                name={"year_id"}
                label={"Year"}
                isRequired
              />{" "}
              <div className={"grid grid-cols-2 gap-3 items-start"}>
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
                    selectOptions: decodeSectionOptionsHandler(
                      sectionOptions()
                    ),
                  }}
                  disabled={!values?.grade_id}
                  name={"section_id"}
                  label={"Section"}
                />
              </div>
              <MySelectField
                option={{
                  selectOptions: decodeSubjectOptionsHandler(subjectOptions),
                }}
                name={"subject_id"}
                label={"Subject"}
                isRequired
              />
              <MyTextField
                name={"point"}
                placeholder={"eg: 5"}
                label={"Point"}
                type={"number"}
              />{" "}
              <div className={"grid grid-cols-2 gap-3 items-start"}>
                <MyCheckInput label={"Compulsory"} name={"is_compulsory"} />
                <MyCheckInput
                  label={"Submit After Deadline"}
                  name={"submit_after_deadline"}
                />
              </div>
              <MyTextField
                isRequired
                name={"due_date"}
                placeholder={"eg: 5"}
                label={"Due Date"}
                type={"datetime-local"}
              />
            </div>
          </FormWrapperComponent>
        </div>
      </div>
    </div>
  );
}

export default AssignmentForm;
