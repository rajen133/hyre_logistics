import React, { useContext } from "react";
import { useFormikContext } from "formik";
import {
  EventInterface,
  EventTargetEnum,
  EventVisibilityEnum,
} from "interfaces";
import {
  MyCheckInput,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
  MyUploadFile,
} from "components";

import {
  decodeGradeOptionsHandler,
  decodeSectionOptionsHandler,
  getEventTargetOptionHandler,
} from "utils";
import { OptionContext } from "context";
import { AD_BSForm } from "contents";
import { useOptionHook } from "hooks";

function NoticeForm() {
  const { values } = useFormikContext<EventInterface>();
  const {
    options: { gradeOptions },
  } = useContext(OptionContext);
  const { getSectionOptionsHandler } = useOptionHook();
  const sectionOptions = getSectionOptionsHandler(values?.grade_id);
  return (
    <>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <MyTextField
          placeholder={"Enter event title"}
          label={"Title"}
          name={"title"}
          isRequired
        />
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
      {values?.target === EventTargetEnum.STUDENTS && (
        <div className={"grid grid-cols-3 gap-3 items-start"}>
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
        </div>
      )}
    </>
  );
}

export default NoticeForm;
