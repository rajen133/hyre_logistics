import React, { useContext, useEffect } from "react";

import moment from "moment";
import { Form, Formik, FormikBag } from "formik";

import { PageTemplate } from "templates";
import { MyTextField } from "components";
import { BookConditionEnum, BookStatusEnum, BookTypeEnum } from "interfaces";

import { BookDataContext } from "../context";
import { IssueReturnBookForm } from "../components";
import { CheckoutBookFormikValue } from "../helpers";
import { CheckoutBookInterface } from "../interfaces";
import { usePageQueryHook } from "hooks";

function IssueReturnBookPage() {
  const {
    searchLists,
    isSearchLoading,
    handlers: { searchBookHandler, checkoutBookHandler },
  } = useContext(BookDataContext);
  const { search } = usePageQueryHook();

  const onSearchHandler = (values, formikHelpers: FormikBag<any, any>) => {
    searchBookHandler(values?.search_text);
    formikHelpers.resetForm({});
  };
  useEffect(() => {
    if (search) {
      searchBookHandler(search);
    }
  }, [search]);
  const bookDetails = searchLists.length > 0 && searchLists[0];
  const onSubmitHandler = async (
    values,
    formikHelpers: FormikBag<any, any>,
  ) => {
    try {
      let payload: CheckoutBookInterface = {
        ...values,
      };
      let dateFormat = "YYYY-MM-DD hh:mm:ss";
      if (payload?.type === BookTypeEnum.ISSUE) {
        delete payload.reserved_on;
        delete payload.reserved_till;
        delete payload.returned_on;
      }
      if (payload.type === BookTypeEnum.RETURN) {
        delete payload.reserved_till;
        delete payload.reserved_on;
        delete payload.expired_on;
      }
      if (payload.type === BookTypeEnum.RESERVE) {
        delete payload.returned_on;
        delete payload.expired_on;
        delete payload.issued_on;
      }

      if (payload?.issued_on) {
        payload.issued_on = moment(payload?.issued_on).format(dateFormat);
      }
      if (payload?.expired_on) {
        payload.expired_on = moment(payload?.expired_on).format(dateFormat);
      }
      if (payload?.returned_on) {
        payload.returned_on = moment(payload?.returned_on).format(dateFormat);
      }
      if (payload?.reserved_till) {
        payload.reserved_till = moment(payload?.reserved_till).format(
          dateFormat,
        );
      }
      if (payload?.reserved_on) {
        payload.reserved_on = moment(payload?.reserved_on).format(dateFormat);
      }

      // if (payload?.type == BookTypeEnum.RETURN) {
      //   payload.status = 1;
      // }
      await checkoutBookHandler(payload, {
        onSuccess() {
          formikHelpers.resetForm({});
        },
      });
    } catch (err) {}
  };
  const cannotIssueReserveBook =
    (bookDetails?.condition === BookConditionEnum.RECYCLED ||
      bookDetails?.condition === BookConditionEnum.NEED_TO_DISCARD) &&
    bookDetails?.status !== BookStatusEnum.TAKEN;
  return (
    <PageTemplate
      title={"Issue Return Book"}
      breadcrumb={[
        {
          name: "Library",
        },
      ]}
    >
      <div className={"w-full flex "}>
        <div
          className={"flex min-w-[800px] bg-white flex-col gap-5 rounded-md"}
        >
          <Formik
            enableReinitialize
            initialValues={{ search_text: search }}
            onSubmit={onSearchHandler}
          >
            <Form>
              <MyTextField
                autoFocus
                name={"search_text"}
                placeholder={"Enter book name"}
              />
            </Form>
          </Formik>
          {!isSearchLoading && !bookDetails ? (
            <div className={"text-center text-[14px] text-gray-500"}>
              No Book details
            </div>
          ) : cannotIssueReserveBook ? (
            <div className={"text-center text-[14px] text-gray-500"}>
              Book is not available to issue or reserve
            </div>
          ) : (
            <></>
          )}

          {isSearchLoading && (
            <div className={"text-center text-[14px] text-gray-500"}>
              Loading...
            </div>
          )}
          {bookDetails && !cannotIssueReserveBook && (
            <Formik
              enableReinitialize
              initialValues={CheckoutBookFormikValue.initialValues({
                book_id: bookDetails?.id,
                type:
                  bookDetails?.status == BookStatusEnum.AVAILABLE
                    ? BookTypeEnum.ISSUE
                    : bookDetails?.status === BookStatusEnum.RESERVED
                      ? BookTypeEnum.ISSUE
                      : BookTypeEnum.RETURN,
                issued_on:
                  bookDetails?.status == BookStatusEnum.RESERVED
                    ? bookDetails?.reservation?.issued_on
                    : bookDetails?.borrower?.issued_on,
                expired_on:
                  bookDetails?.status == BookStatusEnum.RESERVED
                    ? bookDetails?.reservation?.expired_on
                    : bookDetails?.borrower?.expired_on,
                user_id:
                  bookDetails?.status == BookStatusEnum.RESERVED
                    ? bookDetails?.reservation?.user_id
                    : bookDetails?.borrower?.user_id,
                condition: bookDetails?.condition,
              })}
              validationSchema={CheckoutBookFormikValue.validationSchema}
              onSubmit={onSubmitHandler}
            >
              <Form>
                <IssueReturnBookForm bookDetails={bookDetails} />
              </Form>
            </Formik>
          )}
        </div>
      </div>
    </PageTemplate>
  );
}

export default IssueReturnBookPage;
