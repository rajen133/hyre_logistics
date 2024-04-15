import React, { useContext, useEffect, useRef, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { PageTemplate } from "templates";
import {
  BookConditionEnum,
  BookInterface,
  BookStatusEnum,
  IconTypeEnum,
  ParamsStringEnum,
  QueryStringEnum,
  TableColumnInterface,
} from "interfaces";

import { BookDataContext } from "../context";
import { OptionContext } from "context";
import {
  capitalizeAfterSpace,
  decodeBookStatusHandler,
  getIconHelper,
} from "utils";
import {
  BoxModal,
  FormSubmitButtonsComponent,
  MyButton,
  MyTextAreaInput,
  TableComponent,
} from "components";
import { PageLinks } from "routes";
import Barcode from "react-barcode";
import { useReactToPrint } from "react-to-print";
import { Form, Formik } from "formik";
import { GenerateBarCodeModal } from "../modal";

function BookDetailsPage() {
  const navigate = useNavigate();
  const params = useParams<ParamsStringEnum>();
  const [selectedBookForBarCode, setSelectedBookForBarCode] = useState(null);
  const [selectedBookForRecycle, setSelectedBookForRecycle] = useState(null);
  const groupName = params?.id;
  const {
    bookProfile,
    isDetailsLoading,
    handlers: { getBookProfileHandler, recycleBookHandler },
  } = useContext(BookDataContext);
  const {
    optionObjects: { roomOptionsObject, rackOptionsObject, gradeOptionsObject },
  } = useContext(OptionContext);
  const BarcodeIcon = getIconHelper(IconTypeEnum.BARCODE);
  const barCodeRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => barCodeRef.current,
    documentTitle: "Book barcode",
    removeAfterPrint: true,
  });
  useEffect(() => {
    if (groupName) {
      getBookProfileHandler(groupName);
    }
  }, [groupName]);
  const bookDetails = bookProfile?.length > 0 && bookProfile?.[0];
  const detailsKeyValue = {
    Name: bookDetails?.name,
    Quantity: bookProfile?.length,
    Room: roomOptionsObject?.[bookDetails?.room_id]?.name || "-",
    Rack: rackOptionsObject?.[bookDetails?.rack_id]?.name || "-",
    Grade: gradeOptionsObject?.[bookDetails?.grade_id]?.name || "-",
    ISBN: bookDetails?.isbn_no || "-",
    Author: bookDetails?.author || "-",
    Edition: bookDetails?.edition || "-",
    "Published Year": bookDetails?.published_year || "-",
  };
  const tableColumns: TableColumnInterface<BookInterface>[] = [
    {
      title: "SN.",
      render(renderData, key) {
        return <div>{key + 1}.</div>;
      },
    },
    {
      title: "Accession No.",
      render(renderData, key) {
        return <div>{renderData?.code}</div>;
      },
    },
    {
      title: "Condition",
      render(renderData, key) {
        return (
          <div
            className={` text-[12px] ${
              renderData?.condition == BookConditionEnum.RECYCLED
                ? "text-red-500"
                : ""
            }`}
          >
            {capitalizeAfterSpace(renderData?.condition)}
          </div>
        );
      },
    },
    {
      title: "Status",
      render(renderData, key) {
        const { label, color, bgColor } = decodeBookStatusHandler(
          renderData?.status,
        );
        if (renderData?.condition == BookConditionEnum.RECYCLED) {
          return (
            <div
              className={`bg-red-500 text-white text-[12px] px-2 text-center rounded-sm`}
            >
              Recycled
            </div>
          );
        }
        return (
          <div
            className={`${bgColor} ${color} text-[12px] text-center rounded-sm`}
          >
            {label}
          </div>
        );
      },
    },
    {
      title: "",
      render(renderData, key) {
        const buttonLabel = (() => {
          if (renderData?.status === BookStatusEnum.AVAILABLE)
            return "Issue/Reserve";
          if (
            renderData?.status === BookStatusEnum.TAKEN ||
            renderData?.status === BookStatusEnum.RESERVED
          )
            return "Return";
        })();
        return (
          <div className={"flex gap-2 items-center"}>
            <div
              className={"bg-white shadow-md p-2 rounded-md mx-4"}
              onClick={() =>
                setSelectedBookForBarCode({
                  code: renderData?.code,
                  name: renderData?.name,
                })
              }
            >
              <BarcodeIcon />
            </div>
            {renderData?.condition != BookConditionEnum.RECYCLED && (
              <MyButton
                name={"Recycle"}
                iconType={IconTypeEnum.RECYCLE}
                onClick={() => setSelectedBookForRecycle(renderData?.id)}
                isOutline
                size={"sm"}
              />
            )}
            <MyButton
              name={buttonLabel}
              onClick={() => {
                navigate({
                  pathname: PageLinks.book.issueReturn,
                  search: `${QueryStringEnum.SEARCH}=${renderData?.code}`,
                });
              }}
              isOutline
              size={"sm"}
            />
          </div>
        );
      },
    },
  ];
  return (
    <PageTemplate
      title={"Book Details"}
      breadcrumb={[
        {
          name: "Library",
        },
      ]}
      haveBackPath={{
        path: PageLinks.book.list,
        name: "Books",
      }}
    >
      {isDetailsLoading ? (
        <div className={"text-center text-gray-500 text-[14px]"}>
          Loading...
        </div>
      ) : (
        <div className={"grid grid-cols-5 gap-4"}>
          <div className={"col-span-2"}>
            <div className={" bg-gray-50 rounded-sm p-2"}>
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
          <div className={"col-span-3"}>
            <TableComponent column={tableColumns} dataSource={bookProfile} />
          </div>
          {selectedBookForBarCode && (
            <GenerateBarCodeModal
              closeHandler={() => setSelectedBookForBarCode(null)}
              books={[
                {
                  name: selectedBookForBarCode?.name,
                  code: selectedBookForBarCode?.code,
                },
              ]}
            />
          )}
          {selectedBookForRecycle && (
            <BoxModal
              closeHandler={() => setSelectedBookForRecycle(null)}
              title={`Recycle`}
            >
              <Formik
                initialValues={{
                  remarks: "",
                  id: selectedBookForRecycle,
                  condition: BookConditionEnum.RECYCLED,
                }}
                onSubmit={(values) => {
                  recycleBookHandler(values, {
                    onSuccess() {
                      setSelectedBookForRecycle(null);
                      getBookProfileHandler(groupName);
                    },
                  });
                }}
              >
                <Form className={"flex flex-col gap-2"}>
                  <MyTextAreaInput name={"remarks"} label={"Remarks"} />
                  <FormSubmitButtonsComponent
                    cancelButton={{
                      handler() {
                        setSelectedBookForRecycle(null);
                      },
                    }}
                  />
                </Form>
              </Formik>
            </BoxModal>
          )}
        </div>
      )}
    </PageTemplate>
  );
}

export default BookDetailsPage;
