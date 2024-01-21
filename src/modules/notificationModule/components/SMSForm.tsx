import React, { useContext, useMemo } from "react";
import { useFormikContext } from "formik";
import { IconTypeEnum, SMSInterface, TargetEnum } from "interfaces";
import { MySelectField, MyTextAreaInput } from "components";
import {
  decodeGradeOptionsHandler,
  decodeSectionOptionsHandler,
  getEventTargetOptionHandler,
  getIconHelper,
} from "utils";
import { OptionContext } from "context";
import { useOptionHook } from "hooks";
import { getValidPhoneNumbersHandler } from "../helpers";

function SMSForm() {
  const { values, setFieldValue } = useFormikContext<SMSInterface>();
  const {
    options: { gradeOptions },
  } = useContext(OptionContext);
  const { getSectionOptionsHandler } = useOptionHook();
  const CloseIcon = getIconHelper(IconTypeEnum.CLOSE);
  const sectionOptions = getSectionOptionsHandler(values?.grade_id);
  const validNumbers: string[] = useMemo(() => {
    return getValidPhoneNumbersHandler(values?.recipients);
  }, [values?.recipients]);
  const handleRemoveNumber = async (numberToRemove) => {
    const numbers = values?.recipients
      .split(",")
      .filter((num) => num.trim() !== numberToRemove.trim());
    await setFieldValue("recipients", numbers?.join(","));
  };
  return (
    <>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <div className={"col-span-2"}>
          <MyTextAreaInput name={"message"} isRequired label={"SMS"} />
        </div>
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <MySelectField
          option={{
            selectOptions: getEventTargetOptionHandler(),
            callbackHandler(value) {
              setFieldValue("grade_id", "");
              setFieldValue("section_id", "");
            },
          }}
          label={"Target"}
          name={"target"}
        />
        {values?.target === TargetEnum.STUDENTS && (
          <>
            <MySelectField
              option={{
                selectOptions: decodeGradeOptionsHandler(gradeOptions),
              }}
              label={"Grade"}
              name={"grade_id"}
            />
            <MySelectField
              disabled={!values?.grade_id}
              option={{
                selectOptions: decodeSectionOptionsHandler(sectionOptions),
              }}
              label={"Section"}
              name={"section_id"}
            />
          </>
        )}
      </div>
      <div>
        <MyTextAreaInput
          placeholder={"Paste mobile number in new line separated by comma."}
          label={"Recipients"}
          name={"recipients"}
        />
      </div>
      <div className={"flex gap-1 flex-wrap"}>
        {validNumbers?.map((e) => (
          <div
            key={e}
            className={
              "flex items-center gap-2 bg-gray-50 text-[14px] px-2 py-1 rounded-sm"
            }
          >
            {e}
            <CloseIcon
              className={"text-red-500 cursor-pointer text-[18px]"}
              onClick={() => handleRemoveNumber(e)}
            />
          </div>
        ))}
      </div>
    </>
  );
}

export default SMSForm;
