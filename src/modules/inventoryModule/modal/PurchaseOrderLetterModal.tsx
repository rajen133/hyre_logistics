import React, { useContext, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { IconTypeEnum, ParamsStringEnum } from "interfaces";
import { ProductRequestContext, PurchaseOrderContext } from "../context";
import { BoxModal, MyButton } from "components";
import { PageLinks } from "routes";
import { OptionContext } from "context";
import { capitalizeAfterSpace } from "utils";
import { PurchaseOrderTemplate } from "../components";
import { useReactToPrint } from "react-to-print";

function PurchaseOrderLetterModal() {
  const {
    isDetailsLoading,
    details,
    handlers: { getDetailsHandler },
  } = useContext(PurchaseOrderContext);

  const navigate = useNavigate();
  const params = useParams<ParamsStringEnum>();
  const id = params.id;
  const poRef = useRef(null);
  const handlePrint = useReactToPrint({
    content: () => poRef.current,
  });
  useEffect(() => {
    if (id) {
      getDetailsHandler(id);
    }
  }, [id]);

  return (
    <BoxModal
      isFullSize
      closeHandler={() => {
        navigate(PageLinks.inventoryPurchaseOrder.list);
      }}
    >
      {isDetailsLoading ? (
        <div
          className={
            "flex items-center justify-center text-[14px] text-white mt-20 h-full"
          }
        >
          Please wait loading...
        </div>
      ) : (
        <div
          className={"flex flex-col gap-2 h-full overflow-scroll hideScroll"}
        >
          <div className={"py-5 flex justify-end "}>
            <MyButton
              onClick={() => {
                handlePrint();
              }}
              size={"sm"}
              name={"Print"}
              iconType={IconTypeEnum.PRINT}
              colorType={"blue"}
            />
          </div>
          <div
            ref={poRef}
            style={{
              width: "290.0mm",
              minHeight: "410.0mm",
              maxHeight: "410.0mm",
              padding: "30px",
              paddingTop: "50px",
            }}
            className={
              "flex justify-center bg-white overflow-y-scroll h-full pb-10"
            }
          >
            <PurchaseOrderTemplate details={details} />
          </div>
        </div>
      )}
    </BoxModal>
  );
}

export default PurchaseOrderLetterModal;
