import React, { useContext } from "react";
import { useFormikContext } from "formik";
import {
  EventInterface,
  TargetEnum,
  EventTypeEnum,
  EventVisibilityEnum,
} from "interfaces";
import {
  MyCheckInput,
  MySelectField,
  MyTextAreaInput,
  MyTextField,
  MyUploadFile,
} from "components";
import { getEventTargetOptionHandler } from "utils";
import { OptionContext } from "context";
import { useOptionHook } from "hooks";
import { AD_BSForm, GradeGroupForm } from "contents";

function EventForm() {
  const { values } = useFormikContext<EventInterface>();
  const {
    options: { gradeOptions },
  } = useContext(OptionContext);
  const { getSectionOptionsHandler } = useOptionHook();
  const sectionOptions = getSectionOptionsHandler(values?.grade_id);
  return (
    <>
      <div className={"grid grid-cols-3 gap-3 items-center"}>
        <div className={"flex items-center gap-5"}>
          <MyCheckInput
            valueMustCheck
            label={"Holiday"}
            name={"event_type"}
            defaultValue={EventTypeEnum.HOLIDAY}
          />{" "}
          <MyCheckInput
            valueMustCheck
            label={"Event"}
            name={"event_type"}
            defaultValue={EventTypeEnum.EVENTS}
          />
        </div>
        {values.event_type_id !== EventTypeEnum.HOLIDAY && (
          <>
            <div className={"flex items-center gap-5"}>
              <span>All Day Event</span>
              <MyCheckInput iconType={"Toggle"} name={"all_day_event"} />
            </div>

            <div className={"flex items-center gap-5"}>
              <span>Event Type</span>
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
          </>
        )}
      </div>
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
        <AD_BSForm name={"date"} label={"Date"} isRequired />
        {!values?.all_day_event &&
        values?.event_type_id !== EventTypeEnum.HOLIDAY ? (
          <>
            <MyTextField
              type={"time"}
              label={"Start Time"}
              name={"start_time"}
            />
            <MyTextField type={"time"} label={"End Time"} name={"end_time"} />
          </>
        ) : (
          <></>
        )}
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
        <div className={"mt-10"}>
          <MyCheckInput
            label={"Required to attend "}
            name={"compulsory_to_attend"}
          />
        </div>
      </div>
      {values?.target === TargetEnum.STUDENTS && (
        <div className={"grid grid-cols-3 gap-3 items-start"}>
          <GradeGroupForm
            showLabel
            year={{
              hide: true,
            }}
            grade={{
              isNotRequired: true,
            }}
          />
        </div>
      )}
      <div>
        <MySelectField
          option={{
            selectOptions: [],
          }}
          label={"Invite attendees"}
          name={"invitees"}
        />
      </div>
    </>
  );
}

export default EventForm;
