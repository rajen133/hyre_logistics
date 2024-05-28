import React, { useContext, useEffect, useState } from "react";
import { MyButton, MyCheckInput, MySelectField } from "components";
import { decodeGradeExamOptionsHandler } from "utils";
import { IconTypeEnum, RoleTypeEnum } from "interfaces";
import { OptionContext } from "context";
import { useFormikContext } from "formik";
import { useAuthorizationHook, useOptionHook } from "hooks";
import { GradeGroupForm } from "contents";

interface propsInterface {
  printHandler?(): any;
  hideSchoolDetails?: boolean;
  from?: "ledger" | "marksheet";
  setSubmitHandler?(flag: boolean): any;
}
function LedgerFilterComponent({
  printHandler,
  from,
  hideSchoolDetails,
  setSubmitHandler,
}: propsInterface) {
  const [isExporting, setExporting] = useState(false);
  const { values, setFieldValue, submitForm } = useFormikContext<any>();
  const { checkRoleType } = useAuthorizationHook();
  const isStudent = checkRoleType(RoleTypeEnum.STUDENT);
  const { gradeExamOptions } = useOptionHook({
    year_id: values?.year_id,
    grade_id: values?.grade_id,
    fetchGradeExam: true,
  });
  const {
    optionObjects: { examOptionsObject },
  } = useContext(OptionContext);
  const onExportHandler = async () => {
    setExporting(true);
    printHandler();
    setExporting(false);
  };
  useEffect(() => {
    submitForm();
  }, [values]);

  return (
    <div className={"flex flex-col gap-2"}>
      <div className={"grid grid-cols-4 gap-2 items-start"}>
        {!isStudent && (
          <GradeGroupForm
            grade={{
              onChange() {
                setFieldValue("exam_id", "");
                setSubmitHandler(false);
              },
            }}
            showLabel={true}
            inputSize={"sm"}
          />
        )}
        <MySelectField
          inputSize={"sm"}
          isRequired
          disabled={!values?.grade_id || !values?.year_id}
          label={"Exam"}
          option={{
            selectOptions: decodeGradeExamOptionsHandler(
              gradeExamOptions,
              examOptionsObject,
              true,
            ),
            callbackHandler(value) {
              setSubmitHandler(false);
            },
            defaultLabel: "Select Exam",
          }}
          name={"exam_id"}
        />
      </div>
      <div
        className={
          "flex justify-between items-center border-t-[1px] pt-2 mt-2 "
        }
      >
        <div className={"flex items-center gap-2"}>
          {from === "ledger" ? (
            <>
              <MyCheckInput
                inputSize={"sm"}
                name={"show_mark_obtained"}
                iconType={IconTypeEnum.CHECK}
                label={"Marks Obtained"}
              />
              <MyCheckInput
                inputSize={"sm"}
                name={"show_marks_out_of_100"}
                iconType={IconTypeEnum.CHECK}
                label={"Marks out of 100"}
              />
              <MyCheckInput
                inputSize={"sm"}
                name={"show_grade_point"}
                iconType={IconTypeEnum.CHECK}
                label={"Grade Point"}
              />
              <MyCheckInput
                inputSize={"sm"}
                name={"show_grade"}
                iconType={IconTypeEnum.CHECK}
                label={"Grade"}
              />{" "}
            </>
          ) : (
            <>
              {!hideSchoolDetails && (
                <MyCheckInput
                  inputSize={"sm"}
                  name={"showSchoolDetails"}
                  iconType={IconTypeEnum.CHECK}
                  label={"Show School Details"}
                />
              )}
            </>
          )}
        </div>
        <div className={"flex items-center gap-2"}>
          {typeof printHandler === "function" && printHandler && (
            <MyButton
              size={"sm"}
              isOutline
              onClick={onExportHandler}
              disabled={isExporting}
              name={
                isExporting
                  ? "Please wait..."
                  : from == "ledger"
                    ? "Export"
                    : "Print"
              }
            />
          )}
          {/*<MyButton*/}
          {/*  size={"sm"}*/}
          {/*  type={"submit"}*/}
          {/*  iconType={IconTypeEnum.FILTER}*/}
          {/*  name={"Apply"}*/}
          {/*/>*/}
        </div>
      </div>
    </div>
  );
}

export default LedgerFilterComponent;
