import React from "react";
import { MyCheckInput, MyTextField } from "components";
import { useFormikContext } from "formik";
import {
  IconTypeEnum,
  PreferenceInterface,
  StudentIdCardTemplateEnum,
} from "interfaces";
import { IDCardTemplate_Horizontal, IDCardTemplate_Vertical } from "contents";

function StudentIdCardPreferenceTab() {
  const { values } = useFormikContext<PreferenceInterface>();
  return (
    <div>
      <div className={"grid grid-cols-3 border-b-[1px] py-4"}>
        <div className={""}>
          <span>Primary Color</span>
        </div>
        <div className={"flex items-center gap-10 col-span-2"}>
          <MyTextField
            inputSize={"sm"}
            type={"color"}
            name={"student_id_card.primary_color"}
          />{" "}
        </div>
      </div>
      <div className={"grid grid-cols-3 border-b-[1px] py-4"}>
        <div className={""}>
          <span>Border Color</span>
        </div>
        <div className={"flex items-center gap-10 col-span-2"}>
          <MyTextField
            type={"color"}
            inputSize={"sm"}
            name={"student_id_card.border_color"}
          />
        </div>
      </div>
      <div className={"grid grid-cols-3 py-4"}>
        <div className={""}>
          <span>Card Template</span>
        </div>
        <div className={"flex flex-col gap-5"}>
          <div className={"flex items-center gap-10 col-span-2"}>
            <MyCheckInput
              inputSize={"sm"}
              iconType={IconTypeEnum.RADIO}
              name={"student_id_card.template"}
              label={"Horizontal"}
              defaultValue={StudentIdCardTemplateEnum.HORIZONTAL}
            />
            <MyCheckInput
              inputSize={"sm"}
              iconType={IconTypeEnum.RADIO}
              name={"student_id_card.template"}
              label={"Vertical"}
              defaultValue={StudentIdCardTemplateEnum.VERTICAL}
            />
          </div>
          {values?.student_id_card?.template ==
          StudentIdCardTemplateEnum.HORIZONTAL ? (
            <IDCardTemplate_Horizontal
              student_id={"test"}
              name={"John Doe"}
              border_color={values?.student_id_card?.border_color}
              background_color={values?.student_id_card?.primary_color}
            />
          ) : (
            <IDCardTemplate_Vertical
              student_id={"test"}
              name={"John Doe"}
              border_color={values?.student_id_card?.border_color}
              background_color={values?.student_id_card?.primary_color}
            />
          )}
        </div>
      </div>

      <div></div>
    </div>
  );
}

export default StudentIdCardPreferenceTab;
