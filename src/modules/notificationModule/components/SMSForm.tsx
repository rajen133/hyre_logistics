import React, { useMemo } from "react";
import { useFormikContext } from "formik";
import { IconTypeEnum, SMSInterface, TargetEnum } from "interfaces";
import { MySelectField, MyTextAreaInput } from "components";
import { getEventTargetOptionHandler, getIconHelper } from "utils";
import { getValidPhoneNumbersHandler } from "../helpers";
import { GradeGroupForm } from "contents";

function SMSForm() {
  const { values, setFieldValue, errors } = useFormikContext<SMSInterface>();

  const CloseIcon = getIconHelper(IconTypeEnum.CLOSE);
  const validNumbers: string[] = useMemo(() => {
    return getValidPhoneNumbersHandler(values?.recipients);
  }, [values?.recipients]);
  const handleRemoveNumber = async (numberToRemove: string) => {
    const numbers = values?.recipients
      .split(",")
      .filter((num) => num.trim() !== numberToRemove.trim());
    await setFieldValue("recipients", numbers?.join(","));
  };
  console.log(errors);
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
            callbackHandler: async (value) => {
              await setFieldValue("grade_id", "");
              await setFieldValue("section_id", "");
            },
          }}
          isRequired
          label={"Target"}
          name={"target"}
        />
        {values?.target === TargetEnum.STUDENTS && (
          <>
            <GradeGroupForm year={{ hide: true }} showLabel />
          </>
        )}
      </div>
      <div>
        <MyTextAreaInput
          isRequired={values?.target === TargetEnum.OTHERS}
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
