import React, { useContext, useEffect, useRef } from "react";

import moment from "moment";

import { AD_BSForm } from "contents";
import { useFormikContext } from "formik";
import { AppContext, OptionContext } from "context";
import {
  MyButton,
  MyCheckInput,
  MySelectField,
  NameValueComponent,
} from "components";
import {
  BookInterface,
  BookStatusEnum,
  BookTypeEnum,
  IconTypeEnum,
} from "interfaces";
import {
  decodeBookStatusHandler,
  decodeUserOptionsHandler,
  getBookConditionOptionHandler,
} from "utils";

import { CheckoutBookInterface } from "../interfaces";

function IssueReturnBookForm({ bookDetails }: { bookDetails: BookInterface }) {
  const { values, setFieldValue, errors } =
    useFormikContext<CheckoutBookInterface>();
  const userInputRef = useRef<HTMLElement>(null);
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
    bookDetails?.status,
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
        moment(values?.reserved_on)
          .add(dueDay, "day")
          .format("YYYY-MM-DD"),
      );
    }
    if (isTypeIssue && values?.issued_on) {
      await setFieldValue(
        "expired_on",
        moment(values?.expired_on)
          .add(dueDay, "day")
          .format("YYYY-MM-DD"),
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
    if (values?.type != BookTypeEnum.RETURN) userInputRef?.current?.focus();
  }, [values?.book_id]);
  useEffect(() => {
    (async () => {
      await set1DateHandler();
    })();
  }, [values?.type, values?.book_id]);
  useEffect(() => {
    (async () => {
      await set2DateHandler();
    })();
  }, [
    values?.issued_on,
    values?.reserved_on,
    values?.book_id,
    values?.type,
    librarySettings?.default_validity_day,
  ]);
  return (
    <div className={"flex flex-col gap-2"}>
      <div className={"grid grid-cols-2 gap-5 "}>
        <div className={"col-span-1 flex flex-col gap-3"}>
          <>
            {!isTypeReturn && (
              <MySelectField
                inputSize={"sm"}
                name={"user_id"}
                option={{
                  selectOptions: decodeUserOptionsHandler(usersOptions),
                }}
                ref={userInputRef}
                isRequired
                disabled={
                  isTypeReturn ||
                  bookDetails?.status === BookStatusEnum.RESERVED
                }
                label={"User"}
              />
            )}

            {bookDetails?.status == BookStatusEnum?.AVAILABLE && (
              <div className={"flex items-center gap-4"}>
                <MyCheckInput
                  name={"type"}
                  label={"Issue"}
                  inputSize={"sm"}
                  iconType={IconTypeEnum.RADIO}
                  defaultValue={BookTypeEnum.ISSUE}
                />
                <MyCheckInput
                  name={"type"}
                  inputSize={"sm"}
                  label={"Reserve"}
                  iconType={IconTypeEnum.RADIO}
                  defaultValue={BookTypeEnum.RESERVE}
                />
              </div>
            )}

            {isTypeReturn ? (
              <div className={"flex flex-col gap-2"}>
                <NameValueComponent
                  nameStyle={"text-[12px] text-gray-500"}
                  name={"User Name"}
                  value={bookDetails?.borrower?.user_name}
                />
                <div className={"grid grid-cols-2 gap-2"}>
                  <NameValueComponent
                    nameStyle={"text-[12px] text-gray-500"}
                    name={"Issued on"}
                    value={moment(bookDetails?.borrower?.issued_on).format(
                      "YYYY-MM-DD",
                    )}
                  />
                  <NameValueComponent
                    nameStyle={"text-[12px] text-gray-500"}
                    name={"Return on"}
                    value={
                      moment(values?.returned_on).format("YYYY-MM-DD") || "-"
                    }
                  />
                </div>
                <MySelectField
                  name={"condition"}
                  inputSize={"sm"}
                  option={{
                    selectOptions: getBookConditionOptionHandler(),
                  }}
                  label={"Condition"}
                  isRequired
                />

                {bookDetails?.borrower?.fine ? (
                  <div
                    className={
                      "flex flex-col items-center border-t-2 border-dotted  py-2"
                    }
                  >
                    <span className={"text-[18px] font-bold"}>
                      <span className={"text-[12px]"}>Rs. </span>
                      {bookDetails?.borrower?.fine || 0}
                    </span>
                    <div className={"text-gray-500 text-[14px]"}>
                      Total Fine amount
                    </div>
                  </div>
                ) : (
                  <></>
                )}
              </div>
            ) : (
              <>
                <div className={"flex flex-col gap-2"} key={values?.type}>
                  <AD_BSForm
                    inputSize={"sm"}
                    isRequired
                    disabled={isTypeReturn}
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
                        ? moment(values?.issued_on)
                            .add(1, "day")
                            .toDate()
                        : isTypeReserve && values?.reserved_on
                          ? moment(values?.reserved_on)
                              .add(1, "day")
                              .toDate()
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
              </>
            )}
            <MyButton
              size={"md"}
              colorType={"blue"}
              type={"submit"}
              name={"Confirm"}
            />
          </>
        </div>
        <div className={"flex flex-col gap-2"}>
          <b className={"text-[16px]"}>Book Details</b>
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
      </div>
    </div>
  );
}

export default IssueReturnBookForm;
