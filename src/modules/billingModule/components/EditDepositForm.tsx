import React from "react";
import {
  MyButton,
  MyCheckInput,
  MyStudentSelectInput,
  MyTextField,
} from "components";
import { useFormikContext } from "formik";
import { DepositTypeEnum, IconTypeEnum } from "interfaces";

function EditDepositForm({ hideStudent }: { hideStudent?: boolean }) {
  const { values, errors, setFieldValue } = useFormikContext<any>();
  return (
    <div className={"flex flex-col gap-2"}>
      <div className={"input_container"}>
        <div className={"text-[16px] input_label"}>Transactions Type</div>
        <div className={"flex items-start gap-2"}>
          {[
            { name: "Deposit", value: DepositTypeEnum.DEPOSIT },
            // { name: "Withdraw", value: DepositTypeEnum.WITHDRAW },
          ].map((e, key) => {
            return (
              <MyCheckInput
                iconType={IconTypeEnum.RADIO}
                key={key}
                name={"type"}
                label={e?.name}
                defaultValue={e?.value}
              />
            );
          })}
        </div>
      </div>

      {!hideStudent && (
        <MyStudentSelectInput
          value={values?.student_id}
          label={"Student"}
          forceShowErrorMessage={errors?.["student_id"]?.toString()}
          isRequired={true}
          onChangeCallback={async (value) => {
            await setFieldValue("student_id", value);
          }}
        />
      )}
      <MyTextField
        name={"amount"}
        label={"Amount"}
        isRequired
        type={"number"}
        placeholder={"Eg: 2000"}
      />
      <div className={"flex flex-col gap-2"}>
        <span className={"text-[14px] text-gray-500"}>Depositor Details</span>
        <div className={"flex flex-col gap-2"}>
          <MyTextField
            name={"deposited_by"}
            label={"Full Name"}
            placeholder={"Eg: Ram Shrestha"}
            isRequired
          />{" "}
          <MyTextField
            name={"contact_no"}
            label={"Contact"}
            isRequired
            placeholder={"Eg: 98********"}
          />
        </div>
      </div>
      <MyButton name={"Submit"} type={"submit"} />
    </div>
  );
}

export default EditDepositForm;
