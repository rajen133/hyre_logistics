import React, { useContext, useState } from "react";
import { MyButton, MyCheckInput, MySelectField } from "components";
import {
  decodeGradeExamOptionsHandler,
  decodeGradeOptionsHandler,
  decodeSectionOptionsHandler,
  decodeYearOptionsHandler,
} from "utils";
import { IconTypeEnum, SectionInterface } from "interfaces";
import { OptionContext } from "context";
import { useFormikContext } from "formik";
import { useOptionHook } from "hooks";

function LedgerFilterComponent({ printHandler }: { printHandler?() }) {
  const [isExporting, setExporting] = useState(false);
  const { values, setFieldValue } = useFormikContext<any>();
  const { gradeExamOptions } = useOptionHook({
    year_id: values?.year_id,
    grade_id: values?.grade_id,
    fetchGradeExam: true,
  });
  const {
    options: { yearOptions, gradeOptions },
    optionObjects: { examOptionsObject },
  } = useContext(OptionContext);
  const onExportHandler = async () => {
    setExporting(true);
    printHandler();
    setExporting(false);
  };
  let sectionOptions = (): SectionInterface[] => {
    if (values?.grade_id) {
      const sections = gradeOptions?.find(
        (e) => e?.id === values?.grade_id
      )?.sections;
      return sections;
    }
    return [];
  };
  return (
    <div className={"flex flex-col gap-2"}>
      <div className={"grid grid-cols-4 gap-2 items-start"}>
        <MySelectField
          isRequired
          label={"Year"}
          option={{
            selectOptions: decodeYearOptionsHandler(yearOptions),
            defaultLabel: "Select Year",
            callbackHandler() {
              setFieldValue("section_id", "");
              setFieldValue("exam_id", "");
            },
          }}
          name={"year_id"}
        />
        <MySelectField
          isRequired
          label={"Grade"}
          option={{
            selectOptions: decodeGradeOptionsHandler(gradeOptions),
            defaultLabel: "Select Grade",
            callbackHandler() {
              setFieldValue("section_id", "");
              setFieldValue("exam_id", "");
            },
          }}
          name={"grade_id"}
        />
        <MySelectField
          isRequired
          label={"Section"}
          disabled={!values?.grade_id}
          option={{
            selectOptions: decodeSectionOptionsHandler(sectionOptions()),
            defaultLabel: "Select Section",
          }}
          name={"section_id"}
        />
        <MySelectField
          isRequired
          disabled={!values?.grade_id || !values?.year_id}
          label={"Exam"}
          option={{
            selectOptions: decodeGradeExamOptionsHandler(
              gradeExamOptions,
              examOptionsObject,
              true
            ),
            defaultLabel: "Select Exam",
          }}
          name={"exam_id"}
        />
      </div>
      <div className={"flex justify-between items-center "}>
        <div>
          <MyCheckInput
            name={"showSchoolDetails"}
            iconType={IconTypeEnum.CHECK}
            label={"Show School Details"}
          />
        </div>
        <div className={"flex items-center gap-2"}>
          {typeof printHandler === "function" && printHandler && (
            <MyButton
              isOutline
              onClick={onExportHandler}
              disabled={isExporting}
              name={isExporting ? "Please wait..." : "Print"}
            />
          )}

          <MyButton type={"submit"} name={"Submit"} />
        </div>
      </div>
    </div>
  );
}

export default LedgerFilterComponent;
