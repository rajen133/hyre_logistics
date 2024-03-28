import React from "react";
import { MyCheckInput, MySelectField } from "components";
import {
  DateTypeEum,
  IconTypeEnum,
  LanguageTypeEnum,
  MarkCategoryEnum,
  RoleTypeEnum,
} from "interfaces";
import { getWeekendOptionHandler } from "utils";
import { useAuthorizationHook } from "hooks";

function GeneralPreferenceTab() {
  const { checkHaveAccess } = useAuthorizationHook();
  const isAdmin = checkHaveAccess(null, RoleTypeEnum.ADMIN);
  return (
    <div>
      <div className={"grid grid-cols-3 border-b-[1px] py-4"}>
        <div className={""}>
          <span>Default Date</span>
        </div>
        <div className={"flex items-center gap-10 col-span-2"}>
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
        </div>
      </div>
      <div className={"grid grid-cols-3 border-b-[1px] py-4"}>
        <div className={""}>
          <span>Default Date Picker</span>
        </div>
        <div className={"flex items-center gap-10 col-span-2"}>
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
        </div>
      </div>
      <div className={"grid grid-cols-3 border-b-[1px]  py-4"}>
        <div className={""}>
          <span>Default Date Language</span>
        </div>
        <div className={"flex items-center gap-10 col-span-2"}>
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
        </div>
      </div>
      {isAdmin && (
        <>
          <div className={"grid grid-cols-3 items-center border-b-[1px] py-4"}>
            <div className={""}>
              <span>Weekend</span>
            </div>
            <div className={"flex items-center gap-10 col-span-2"}>
              <MySelectField
                option={{
                  selectOptions: getWeekendOptionHandler(),
                }}
                name={"weekend"}
              />
            </div>
          </div>{" "}
          <div className={"grid grid-cols-3 border-b-[1px] py-4"}>
            <div className={""}>
              <span>Marks Category</span>
            </div>
            <div className={"flex items-center gap-10 col-span-2"}>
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
            </div>
          </div>
          <div className={"grid grid-cols-3  py-4"}>
            <div className={""}>
              <span>Features</span>
            </div>
            <div className={"flex items-center gap-10 col-span-2"}>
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
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default GeneralPreferenceTab;
