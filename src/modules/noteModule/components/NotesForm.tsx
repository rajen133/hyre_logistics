import React, { useContext } from "react";
import {
  FormWrapperComponent,
  MyCheckInput,
  MyTextAreaInput,
  MyTextField,
  MyUploadFile,
} from "components";
import { OptionContext } from "context";
import { GradeGroupForm } from "contents";
import { NotePublishedEnum } from "interfaces";

function NotesForm() {
  const {
    optionObjects: { subjectOptionsObject },
  } = useContext(OptionContext);

  return (
    <div className={"flex flex-col gap-4"}>
      <div className={"grid grid-cols-3 items-start gap-5"}>
        <MyTextField
          isRequired
          label={"Name"}
          name={"name"}
          placeholder={"eg: Research work "}
        />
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
        {/*<MyTextField*/}
        {/*  isNiceToHave*/}
        {/*  name={"resource_link"}*/}
        {/*  abbreviation={"Link of resource or instructions."}*/}
        {/*  placeholder={"eg: www.aa.com"}*/}
        {/*  label={"Link"}*/}
        {/*/>*/}
        {/*<MyTextField*/}
        {/*  name={"genre"}*/}
        {/*  placeholder={"eg: Fiction"}*/}
        {/*  label={"Genre"}*/}
        {/*/>{" "}*/}
        <div className={"flex items-center gap-5 mt-10"}>
          <MyCheckInput
            defaultValue={NotePublishedEnum.PUBLISHED}
            name={"is_published"}
            label={"Published"}
          />
          <MyCheckInput
            defaultValue={NotePublishedEnum.UNPUBLISHED}
            name={"is_published"}
            label={"Unpublished"}
          />
        </div>
      </div>
      <div className={"grid grid-cols-4 gap-5"}>
        <GradeGroupForm
          grade={{ isNotRequired: true }}
          year={{ hide: true }}
          section={{ isNotRequired: true }}
          showLabel
        />
      </div>
      <div className={"grid grid-cols-3 items-start gap-5"}>
        <MyUploadFile documentType={"document"} name={"file"} label={"File"} />
      </div>
    </div>
  );
}

export default NotesForm;
