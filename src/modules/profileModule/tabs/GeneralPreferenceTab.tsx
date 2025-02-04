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
  const Lists = [
    {
      title: "Default Date",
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
          {
            title: "Marks Category",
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
          {
            title: "Features",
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
            title: "Maximum Leave Allowed Per Year",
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
        ]
      : []),
  ];
  return (
    <div>
      {Lists?.map((e, key) => {
        const isLastIndex = Lists.length - 1 == key;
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
  );
}

export default GeneralPreferenceTab;
