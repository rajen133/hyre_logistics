import React from "react";
import { useFormikContext } from "formik";
import { EventInterface, TargetEnum, EventVisibilityEnum } from "interfaces";
import {
  MyCheckInput,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
  MyUploadFile,
} from "components";

import { getEventTargetOptionHandler } from "utils";
import { AD_BSForm, GradeGroupForm } from "contents";

function NoticeForm() {
  const { values } = useFormikContext<EventInterface>();
  return (
    <>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <MyTextField
          placeholder={"Enter notice title"}
          label={"Title"}
          name={"title"}
          isRequired
        />
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <MyUploadFile
          label={"Thumbnail"}
          documentType={"document"}
          name={"thumbnail"}
        />
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <AD_BSForm isRequired label={"Date"} name={"date"} />
        <div className={"flex items-center gap-5 mt-10"}>
          <span>Visibility</span>
          <MyCheckInput
            valueMustCheck
            label={"Closed"}
            name={"visibility"}
            defaultValue={EventVisibilityEnum.CLOSE}
          />
          <MyCheckInput
            valueMustCheck
            label={"Open"}
            name={"visibility"}
            defaultValue={EventVisibilityEnum.OPEN}
          />
        </div>
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <div className={"col-span-2"}>
          <MyTextAreaInput
            name={"description"}
            isNiceToHave
            label={"Description"}
          />
        </div>
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <MySelectField
          option={{
            selectOptions: getEventTargetOptionHandler(),
          }}
          label={"Target"}
          name={"target"}
        />
      </div>
      {values?.target === TargetEnum.STUDENTS && (
        <div className={"grid grid-cols-3 gap-3 items-start"}>
          <GradeGroupForm year={{ hide: true }} showLabel />
        </div>
      )}
    </>
  );
}

export default NoticeForm;
