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
                name: "accession_from",
                placeholder: "eg: A0001",
                label: "Accession From",
                isRequired: true,
                errorMessage: " ",
              },
              {
                name: "accession_to",
                placeholder: "eg: A0005",
                label: "Accession To",
                isRequired: true,
                errorMessage: " ",
              },
            ],
          }}
          configuration={{
            showInLineFilterButton: true,
            hideSubmitValuesInQuery: true,
            onSubmitHandler(query?: any): any {
              getListsHandler({
                by_accession_no: true,
                accession_from: query?.accession_from,
                accession_to: query?.accession_to,
              });
            },
          }}
        />
        {isLoading ? (
          <div className={"text-center text-[14px] text-gray-500"}>
            Loading...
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
