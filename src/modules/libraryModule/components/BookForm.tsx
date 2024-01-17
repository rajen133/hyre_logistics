import React, { useContext } from "react";
import { MySelectField, MyTextField } from "components";
import {
  decodeGradeOptionsHandler,
  decodeRackOptionsHandler,
  decodeRoomOptionsHandler,
  getBookConditionOptionHandler,
} from "utils";
import { OptionContext } from "context";
import { useOptionHook } from "hooks";
import { useFormikContext } from "formik";

function BookForm() {
  const {
    options: { gradeOptions, roomOptions },
  } = useContext(OptionContext);
  const { values } = useFormikContext<any>();
  const { getRackOptionsHandler } = useOptionHook();
  const rackOptions = getRackOptionsHandler(values?.room_id);
  return (
    <div className={"flex flex-col gap-10"}>
      <div className={"grid grid-cols-3 items-start gap-2"}>
        <MyTextField
          isRequired
          name={"name"}
          label={"Name"}
          placeholder={"eg: Nepali"}
        />
        <MyTextField
          isRequired
          name={"quantity"}
          label={"Quantity"}
          type={"number"}
          placeholder={"eg: 5"}
        />
        <MySelectField
          option={{
            selectOptions: decodeGradeOptionsHandler(gradeOptions),
          }}
          abbreviation={"For textbooks, and study materials"}
          name={"grade_id"}
          label={"Grade"}
        />
        <MySelectField
          option={{
            selectOptions: getBookConditionOptionHandler(),
          }}
          name={"condition"}
          isRequired
          label={"Book Condition"}
        />
        <MySelectField
          option={{
            selectOptions: decodeRoomOptionsHandler(roomOptions),
          }}
          isRequired
          name={"room_id"}
          label={"Room"}
        />
        <MySelectField
          isRequired
          disabled={!values?.room_id}
          option={{
            selectOptions: decodeRackOptionsHandler(rackOptions),
          }}
          name={"rack_id"}
          label={"Rack"}
        />
        <MyTextField
          name={"isbn_no"}
          label={"ISBN"}
          abbreviation={"International Standard Book Number"}
          isNiceToHave
          placeholder={"eg: 9783161484100"}
        />
        <MyTextField
          name={"edition"}
          label={"Edition"}
          placeholder={"eg: 1st edition"}
        />
        <MyTextField
          name={"author"}
          label={"Author"}
          isNiceToHave
          placeholder={"eg: Govinda Prasad "}
        />
        <MyTextField
          name={"published_year"}
          label={"Published Year"}
          isNiceToHave
          placeholder={"eg: 2018"}
        />{" "}
        <MyTextField
          name={"publisher"}
          label={"Publisher"}
          placeholder={"eg: Hamro Nepali Kitab"}
        />
      </div>
    </div>
  );
}

export default BookForm;
