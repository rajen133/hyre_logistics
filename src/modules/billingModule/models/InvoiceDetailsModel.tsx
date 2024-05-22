import React, { useRef } from "react";
import { IconTypeEnum, InvoiceInterface } from "interfaces";
import { BoxModal, MyButton } from "components";
import { StudentInvoiceTemplate } from "contents";
import { useReactToPrint } from "react-to-print";

interface PropsInterface {
  invoice: InvoiceInterface;
  onCloseHandler: any;
}

function InvoiceDetailsModel({ invoice, onCloseHandler }: PropsInterface) {
  const invoiceRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => invoiceRef.current,
  });

  return (
    <BoxModal
      title={`Invoice Details | ${invoice?.invoice?.student?.name}`}
      closeHandler={() => onCloseHandler()}
    >
      <div className={"pr-2 flex flex-col gap-2"}>
        <div>
          <MyButton
            isOutline
            size={"sm"}
            onClick={handlePrint}
            name={"Print"}
            iconType={IconTypeEnum.PRINT}
          />
        </div>
        <div ref={invoiceRef} style={{ width: "210mm" }}>
          <StudentInvoiceTemplate invoice={invoice} />
        </div>
      </div>
    </BoxModal>
  );
}

export default InvoiceDetailsModel;
