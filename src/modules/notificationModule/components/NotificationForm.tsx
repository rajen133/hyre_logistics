import React, { useContext } from "react";
import {
  MySelectField,
  MyTextAreaInput,
  MyTextField,
  MyUploadFile,
} from "components";

import { decodeUserOptionsHandler } from "utils";
import { GradeGroupForm } from "contents";
import { OptionContext } from "context";

function NotificationForm() {
  const {
    options: { usersOptions },
  } = useContext(OptionContext);
  return (
    <>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <MyTextField
          placeholder={"eg: Assignment Reminder"}
          label={"Title"}
          name={"title"}
          isRequired
        />
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}></div>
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
        <div className={"col-span-2"}>
          <MySelectField
            option={{
              selectOptions: decodeUserOptionsHandler(usersOptions),
            }}
            label={"Users"}
            name={"user_lists"}
          />
        </div>
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <MyUploadFile
          documentType={"document"}
          name={"assets"}
          label={"Assets"}
        />
      </div>
      <div className={"grid grid-cols-3 gap-3 items-start"}></div>
      <div className={"grid grid-cols-3 gap-3 items-start"}>
        <GradeGroupForm
          year={{ hide: true }}
          grade={{ isNotRequired: true }}
          section={{ isNotRequired: true }}
          showLabel
        />
      </div>
    </>
  );
}

export default NotificationForm;
