import React from "react";
import { MyCheckInput, MySelectField, MyTextField } from "components";
import {
  DateTypeEum,
  IconTypeEnum,
  LanguageTypeEnum,
  MarkCategoryEnum,
  RoleTypeEnum,
} from "interfaces";
import { getWeekDayOptionHandler } from "utils";
import { useAuthorizationHook } from "hooks";

function GeneralPreferenceTab() {
  const { checkHaveAccess } = useAuthorizationHook();
  const isAdmin = checkHaveAccess(null, RoleTypeEnum.ADMIN);
  const Lists: Record<
    string,
    {
      title: string;
      Content: any;
    }[]
  > = {
    "Date & Time Settings": [
      {
        title: "Default Date Format",
        Content: (
          <>
            <MyCheckInput
              valueMustCheck
              iconType={IconTypeEnum.RADIO}
              defaultValue={DateTypeEum.ENGLISH}
              label={"AD"}
              name={"default_date"}
            />
            <MyCheckInput
              valueMustCheck
              iconType={IconTypeEnum.RADIO}
              defaultValue={DateTypeEum.NEPALI}
              label={"BS"}
              name={"default_date"}
            />
          </>
        ),
      },
      {
        title: "Default Date Picker",
        Content: (
          <>
            <MyCheckInput
              valueMustCheck
              iconType={IconTypeEnum.RADIO}
              defaultValue={DateTypeEum.ENGLISH}
              label={"AD"}
              name={"default_datepicker"}
            />
            <MyCheckInput
              valueMustCheck
              iconType={IconTypeEnum.RADIO}
              defaultValue={DateTypeEum.NEPALI}
              label={"BS"}
              name={"default_datepicker"}
            />
          </>
        ),
      },
      {
        title: "Default Date Language",
        Content: (
          <>
            <MyCheckInput
              valueMustCheck
              iconType={IconTypeEnum.RADIO}
              defaultValue={LanguageTypeEnum.ENGLISH}
              label={"English"}
              name={"default_language"}
            />
            <MyCheckInput
              valueMustCheck
              iconType={IconTypeEnum.RADIO}
              defaultValue={LanguageTypeEnum.NEPALI}
              label={"Nepali"}
              name={"default_language"}
            />
          </>
        ),
      },
      ...(isAdmin
        ? [
            {
              title: "Weekend",
              Content: (
                <>
                  {" "}
                  <MySelectField
                    option={{
                      selectOptions: getWeekDayOptionHandler(),
                    }}
                    name={"weekend"}
                  />
                </>
              ),
            },
          ]
        : []),
    ],
    "Academic & Assessment Settings": [
      ...(isAdmin
        ? [
            {
              title: "Grading Categories",
              Content: (
                <>
                  <MyCheckInput
                    label={"Theory"}
                    defaultValue={MarkCategoryEnum.THEORY}
                    name={"marks_category"}
                  />
                  <MyCheckInput
                    label={"Practical"}
                    defaultValue={MarkCategoryEnum.PRACTICAL}
                    name={"marks_category"}
                  />
                  <MyCheckInput
                    label={"CAS (Creativity, activity, service)"}
                    defaultValue={MarkCategoryEnum.CAS}
                    name={"marks_category"}
                  />
                </>
              ),
            },
          ]
        : []),
    ],
    "System Configuration": [
      ...(isAdmin
        ? [
            {
              title: "Enabled Features ",
              Content: (
                <>
                  <MyCheckInput
                    label={"House"}
                    valueTypeBoolean
                    name={"features.show_house"}
                  />
                  <MyCheckInput
                    valueTypeBoolean
                    label={"Stream"}
                    name={"features.show_stream"}
                  />
                  <MyCheckInput
                    valueTypeBoolean
                    label={"Level"}
                    name={"features.show_level"}
                  />
                </>
              ),
            },
          ]
        : []),
    ],
    "Age Restrictions": [
      ...(isAdmin
        ? [
            {
              title: "Minimum Student Age Requirement",
              Content: (
                <div className={"flex items-center gap-2"}>
                  <MyTextField
                    placeholder={"eg: 10"}
                    name={"minimum_student_age_requirement"}
                    type={"number"}
                  />
                  Years
                </div>
              ),
            },
            {
              title: "Minimum Staff Age Requirement",
              Content: (
                <div className={"flex items-center gap-2"}>
                  <MyTextField
                    placeholder={"eg: 10"}
                    name={"minimum_staff_age_requirement"}
                    type={"number"}
                  />
                  Years
                </div>
              ),
            },
          ]
        : []),
    ],
    "Leave Management": [
      {
        title: "Do Not Count Holidays and Weekends as Leave Days",
        Content: (
          <>
            <MyCheckInput
              defaultValue={true}
              label={"Yes"}
              valueTypeBoolean
              name={"skip_holiday"}
            />
            <MyCheckInput
              defaultValue={false}
              valueTypeBoolean
              label={"No"}
              name={"skip_holiday"}
            />
          </>
        ),
      },
      {
        title: "Annual Leave Quota",
        Content: (
          <>
            <MyTextField
              label={"Sick leave"}
              placeholder={"eg: 10"}
              name={"allowed_leave_per_annum.sick_leave"}
              type={"number"}
            />
            <MyTextField
              type={"number"}
              label={"Annual leave"}
              placeholder={"eg: 10"}
              name={"allowed_leave_per_annum.annual_leave"}
            />
          </>
        ),
      },
    ],
  };
  return (
    <div className={"flex flex-col gap-10"}>
      {Object.keys(Lists).map((key) => {
        const inputValues = Lists[key];
        if (!inputValues?.length) {
          return;
        }
        return (
          <div className={"flex flex-col gap-2"}>
            <span className={"font-displaySemiBold"}>{key}</span>
            <div className={"flex flex-col "}>
              {inputValues?.map((e, key) => {
                const isLastIndex = inputValues.length - 1 == key;
                return (
                  <div
                    key={key}
                    className={`grid grid-cols-3 items-center ${
                      isLastIndex ? "" : "border-b-[1px] "
                    } py-4`}
                  >
                    <div className={""}>
                      <span>{e?.title}</span>
                    </div>
                    <div className={"flex items-start gap-10 col-span-2"}>
                      {e?.Content}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default GeneralPreferenceTab;
