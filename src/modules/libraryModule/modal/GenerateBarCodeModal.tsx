import React, { useRef } from "react";
import Barcode from "react-barcode";
import { BoxModal, MyButton } from "components";
import { IconTypeEnum } from "interfaces";
import { useReactToPrint } from "react-to-print";

interface PropsInterface {
  closeHandler(): any;
  books: { code: string; name: string }[];
}
function GenerateBarCodeModal({ books, closeHandler }: PropsInterface) {
  const barCodeRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => barCodeRef.current,
    documentTitle: "Book barcode",
    removeAfterPrint: true,
  });
  return (
    <BoxModal width={950} closeHandler={() => closeHandler()} title={`Barcode`}>
      <div className={"flex flex-col gap-2"}>
        <div className={"flex justify-center"}>
          <MyButton
            colorType={"blue"}
            name={"Print"}
            size={"sm"}
            onClick={() => handlePrint()}
            iconType={IconTypeEnum.PRINT}
          />
        </div>
        <div ref={barCodeRef} className={`grid grid-cols-4 gap-5 `}>
          {books?.map((book, key) => {
            return (
              <div
                className={"flex flex-col items-center justify-center gap-2"}
              >
                <div className={"text-[12px] mb-[-10px] text-center"}>
                  {book?.name}
                </div>
                <Barcode
                  fontSize={10}
                  background={"transparent"}
                  height={60}
                  value={book?.code}
                />
              </div>
            );
          })}
        </div>
      </div>
    </BoxModal>
  );
}

export default GenerateBarCodeModal;
