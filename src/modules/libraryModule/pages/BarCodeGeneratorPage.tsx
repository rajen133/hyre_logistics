import React, { useContext, useRef } from "react";

import Barcode from "react-barcode";

import { PageTemplate } from "templates";
import { IconTypeEnum } from "interfaces";
import { FilterComponent, MyButton } from "components";

import { BookDataContext } from "../context";
import { useReactToPrint } from "react-to-print";

function BarCodeGeneratorPage() {
  const {
    lists,
    isLoading,
    handlers: { getListsHandler },
  } = useContext(BookDataContext);
  const barCodeRef = useRef();

  const handlePrint = useReactToPrint({
    content: () => barCodeRef.current,
    documentTitle: "Book barcode",
    removeAfterPrint: true,
  });
  const onSubmitHandler = (query: any) => {
    const validNumbers = (() => {
      return query?.accession_no
        ?.split(",")
        .map((e) => e?.replace(/\s+/g, ""))
        .join(",");
    })();
    getListsHandler({
      by_accession_no: true,
      accession_numbers: validNumbers,
    });
  };
  return (
    <PageTemplate
      title={"Barcode Generator"}
      breadcrumb={[
        {
          name: "Library",
        },
      ]}
    >
      <div className={"flex flex-col gap-5"}>
        <FilterComponent
          inputFields={{
            customTextFields: [
              {
                name: "accession_no",
                placeholder: "eg: AC1000-AC1010, AC2000-AC2100, AC1015, AC1016",
                label: "Accession",
                isRequired: true,
                errorMessage: " ",
              },
            ],
          }}
          configuration={{
            showInLineFilterButton: true,
            hideSubmitValuesInQuery: true,
            onSubmitHandler: onSubmitHandler,
          }}
        />
        <div className={"text-[14px] bg-yellow-100 px-2 py-1"}>
          Supported Accession format: AC1000-AC1010, AC2000-AC2100, AC1015,
          AC1016
        </div>
        {isLoading || lists?.length < 1 ? (
          <div className={"text-center text-[14px] text-gray-500"}>
            {isLoading ? "Loading..." : "No data"}
          </div>
        ) : (
          <>
            {lists?.length > 0 && (
              <div className={"flex items-center gap-2"}>
                <MyButton
                  iconType={IconTypeEnum.PRINT}
                  size={"sm"}
                  colorType={"white"}
                  isOutline
                  name={"Print"}
                  onClick={() => handlePrint()}
                />
              </div>
            )}
            <div ref={barCodeRef} className={"grid grid-cols-5 "}>
              {lists?.map((e, key) => {
                return (
                  <div
                    className={`flex items-center justify-center flex-col text-center `}
                  >
                    <div className={"text-[12px] mb-[-10px] text-center"}>
                      {e?.name}
                    </div>
                    <Barcode
                      fontSize={10}
                      background={"transparent"}
                      height={60}
                      key={key}
                      value={e?.code}
                    />
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </PageTemplate>
  );
}

export default BarCodeGeneratorPage;
