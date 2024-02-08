import React, { useContext, useEffect } from "react";

import moment from "moment";
import { useFormikContext } from "formik";

import { AD_BSForm } from "contents";
import { AppContext, OptionContext } from "context";
import { MyButton, MyCheckInput, MySelectField } from "components";
import { BookInterface, BookTypeEnum, IconTypeEnum } from "interfaces";
import { decodeBookStatusHandler, decodeUserOptionsHandler } from "utils";

import { CheckoutBookInterface } from "../interfaces";

function IssueReturnBookForm({ bookDetails }: { bookDetails: BookInterface }) {
  const { values, setFieldValue } = useFormikContext<CheckoutBookInterface>();
  const {
    options: { usersOptions },
    optionObjects: { gradeOptionsObject, rackOptionsObject, roomOptionsObject },
  } = useContext(OptionContext);
  const {
    state: { librarySettings },
  } = useContext(AppContext);
  const detailsKeyValue = {
    Name: bookDetails?.name,
    Room: roomOptionsObject?.[bookDetails?.room_id]?.name || "-",
    Rack: rackOptionsObject?.[bookDetails?.rack_id]?.name || "-",
    Grade: gradeOptionsObject?.[bookDetails?.grade_id]?.name || "-",
    ISBN: bookDetails?.isbn_no || "-",
    Author: bookDetails?.author || "-",
    Edition: bookDetails?.edition || "-",
    "Published Year": bookDetails?.published_year || "-",
  };
  const { label, color, bgColor } = decodeBookStatusHandler(
    bookDetails?.status
  );
  const isTypeReserve = values?.type == BookTypeEnum.RESERVE;
  const isTypeIssue = values?.type == BookTypeEnum.ISSUE;
  const isTypeReturn = values?.type == BookTypeEnum.RETURN;
  async function set2DateHandler() {
    const dueDay = librarySettings?.default_validity_day;
    if (!dueDay) return;
    if (isTypeReserve && values?.reserved_on) {
      await setFieldValue(
        "reserved_till",
        moment(values?.reserved_on).add(dueDay, "day").format("YYYY-MM-DD")
      );
    }
    if (isTypeIssue && values?.issued_on) {
      await setFieldValue(
        "expired_on",
        moment(values?.expired_on).add(dueDay, "day").format("YYYY-MM-DD")
      );
    }
  }

  async function set1DateHandler() {
    if (isTypeReturn && !values?.returned_on) {
      await setFieldValue("returned_on", moment().format("YYYY-MM-DD"));
    }
    if (isTypeIssue && !values?.issued_on) {
      await setFieldValue("issued_on", moment().format("YYYY-MM-DD"));
    }
    if (isTypeReserve && !values?.reserved_on) {
      await setFieldValue("reserved_on", moment().format("YYYY-MM-DD"));
    }
  }
  useEffect(() => {
    (async () => {
      await set1DateHandler();
    })();
  }, [values?.type]);
  useEffect(() => {
    (async () => {
      await set2DateHandler();
    })();
  }, [values?.issued_on, values?.reserved_on]);

  return (
    <div className={"flex flex-col gap-2"}>
      <b className={"text-[16px]"}>Book Details</b>
      <div className={"grid grid-cols-2 gap-5 "}>
        <div className={"flex flex-col gap-2"}>
          <div className={`${color} ${bgColor} rounded-sm text-center`}>
            {label}
          </div>
          <div className={"col-span-1 bg-gray-50  rounded-sm p-2"}>
            {Object.keys(detailsKeyValue).map((e, key) => {
              const isLast = Object.keys(detailsKeyValue)?.length == key + 1;
              return (
                <div
                  className={`grid grid-cols-6 gap-4 text-gray-800 ${
                    !isLast && "border-b-[1px]"
                  }  py-1 text-[14px]`}
                  key={key}
                >
                  <div className={"text-left col-span-2"}>{e}</div>
                  <div className={"col-span-4"}>{detailsKeyValue?.[e]}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div className={"col-span-1 flex flex-col gap-3"}>
          <>
            {values?.type != BookTypeEnum.RETURN && (
              <div className={"flex items-center gap-4"}>
                <MyCheckInput
                  name={"type"}
                  label={"Issue"}
                  iconType={IconTypeEnum.RADIO}
                  defaultValue={BookTypeEnum.ISSUE}
                />
                <MyCheckInput
                  name={"type"}
                  label={"Reserve"}
                  iconType={IconTypeEnum.RADIO}
                  defaultValue={BookTypeEnum.RESERVE}
                />
              </div>
            )}
            <MySelectField
              inputSize={"sm"}
              name={"user_id"}
              option={{
                selectOptions: decodeUserOptionsHandler(usersOptions),
              }}
              isRequired
              label={"User"}
            />
            <div className={"flex flex-col gap-2"} key={values?.type}>
              <AD_BSForm
                inputSize={"sm"}
                isRequired
                name={isTypeReserve ? "reserved_on" : "issued_on"}
                label={isTypeReserve ? "Reserved on" : "Issued on"}
              />
              <AD_BSForm
                inputSize={"sm"}
                isRequired
                name={
                  isTypeReserve
                    ? "reserved_till"
                    : isTypeIssue
                    ? "expired_on"
                    : "returned_on"
                }
                minDate={
                  (isTypeIssue || isTypeReturn) && values?.issued_on
                    ? moment(values?.issued_on).add(1, "day").toDate()
                    : isTypeReserve && values?.reserved_on
                    ? moment(values?.reserved_on).add(1, "day").toDate()
                    : null
                }
                label={
                  isTypeReserve
                    ? "Reserved till"
                    : isTypeIssue
                    ? "Expired on"
                    : "Returned on"
                }
              />
            </div>

            <MyButton
              size={"md"}
              colorType={"blue"}
              type={"submit"}
              name={"Confirm"}
            />
          </>
        </div>
      </div>
    </div>
  );
}

export default IssueReturnBookForm;
