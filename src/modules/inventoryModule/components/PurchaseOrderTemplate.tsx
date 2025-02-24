import React, { useContext } from "react";
import { PurchaseOrderInterface } from "interfaces";
import { AppContext, OptionContext } from "context";
import { getFullNameHandler } from "utils";

function PurchaseOrderTemplate({
  details,
}: {
  details: PurchaseOrderInterface;
}) {
  const {
    state: { profileDetails },
  } = useContext(AppContext);
  const {
    optionObjects: {
      inventoryVendorOptionsObject,
      inventoryProductOptionsObject,
      informationOptionsObject,
    },
  } = useContext(OptionContext);
  const tenantDetails = profileDetails?.tenant;
  const vendorDetails = inventoryVendorOptionsObject?.[details?.vendor_id];
  const totalAmount = (() => {
    return details?.purchase_order?.reduce((previousValue, currentValue) => {
      return (
        previousValue + currentValue?.quantity * currentValue?.price_per_unit ||
        0
      );
    }, 0);
  })();
  return (
    <div
      className={
        "flex flex-col gap-20 justify-between uppercase text-[14px] w-full h-full "
      }
    >
      <div className={"flex flex-col gap-10"}>
        {/*  Top*/}
        <div className={"grid grid-cols-2 gap-5"}>
          <div className={"flex flex-col gap-2"}>
            <span className={"text-[21px]"}>{tenantDetails?.name}</span>
            <div className={"flex flex-col "}>
              <span>{tenantDetails?.address}</span>
              <span>
                {
                  informationOptionsObject?.[tenantDetails?.district_id]
                    ?.sub_category
                }{" "}
                {
                  informationOptionsObject?.[tenantDetails?.province_id]
                    ?.sub_category
                }
              </span>
              <span>Phone: {tenantDetails?.contact_number}</span>
              <span>Fax: -</span>
              <span>Website: - </span>
            </div>
          </div>
          <div className={"flex flex-col items-end uppercase"}>
            <span
              className={"text-[46.6px] font-displaySemiBold text-[#7a8cc3]"}
            >
              Purchase Order
            </span>
            <div
              className={"flex flex-col gap-1 items-end justify-end-end w-full"}
            >
              <div className={"flex items-center gap-2"}>
                <span className={"min-w-[50px]"}>Date</span>
                <div
                  className={"border border-black h-[30px] min-w-[200px]"}
                ></div>
              </div>
              <div className={"flex items-center gap-2"}>
                <span className={"min-w-[50px]"}>PO #</span>
                <div
                  className={"border border-black h-[30px] min-w-[200px]"}
                ></div>
              </div>
            </div>
          </div>
        </div>
        {/*  Vendor, ship to details*/}
        <div className={"grid grid-cols-2 gap-14"}>
          <div className={"flex flex-col gap-1"}>
            <div
              className={
                "font-displaySemiBold w-full bg-blue-900 px-4 py-1 text-white"
              }
            >
              Vendor
            </div>
            <div className={"flex flex-col px-3"}>
              <span>{vendorDetails?.name}</span>
              <span>{vendorDetails?.address}</span>
              <span>Phone: {vendorDetails?.contact_no}</span>
              <span>Fax:</span>
            </div>
          </div>
          <div className={"flex flex-col gap-1"}>
            <div
              className={
                "w-full bg-blue-900 px-4 py-1 font-displaySemiBold text-white"
              }
            >
              Ship To
            </div>
            <div className={"flex flex-col px-3"}>
              <span>[Name]</span>
              <span>[Company Name]</span>
              <span>[Street address]</span>
              <span>[City St Zip]</span>
              <span>Phone: (000) 000-0000</span>
            </div>
          </div>
        </div>
        {/*  Receiver details*/}
        <table className={"border border-black border-collapse capitalize "}>
          <thead
            className={
              "bg-blue-900 text-white font-displaySemiBold h-[30px] text-center uppercase "
            }
          >
            <th>Requisitioner</th>
            <th>Ship Via</th>
            <th>F.O.B.</th>
            <th>Shipping terms</th>
          </thead>
          <tbody>
            <tr className={"border border-black border-collapse h-[30px]"}>
              <td className={"border border-black border-collapse px-2"}></td>
              <td className={"border border-black border-collapse"}></td>
              <td className={"border border-black border-collapse"}></td>
              <td className={"border border-black border-collapse"}></td>
            </tr>
          </tbody>
        </table>
        {/*  Items details*/}
        <table className={" capitalize"}>
          <thead
            className={
              "bg-blue-900 text-white font-displaySemiBold h-[30px] text-center uppercase"
            }
          >
            <th>Item#</th>
            <th>QTY</th>
            <th>Unit Price</th>
            <th>Total</th>
          </thead>
          <tbody>
            {details?.purchase_order?.map((e, key) => {
              return (
                <tr
                  key={key}
                  className={"border border-black border-collapse h-[30px]"}
                >
                  <td className={"border border-black border-collapse px-2"}>
                    {inventoryProductOptionsObject?.[e?.product_id]?.name} (
                    {inventoryProductOptionsObject?.[e?.product_id]?.sku})
                  </td>
                  <td className={"border border-black border-collapse px-2"}>
                    {e?.quantity}
                  </td>
                  <td className={"border border-black border-collapse px-2"}>
                    Rs. {e?.price_per_unit}
                  </td>
                  <td
                    className={
                      "border border-black border-collapse bg-gray-100 px-2"
                    }
                  >
                    Rs. {e?.price}
                  </td>
                </tr>
              );
            })}

            <tr className={" h-[20px]"}>
              <td colSpan={2}></td>
              <td className={"px-2"}>SubTotal</td>
              <td className={"bg-gray-100 px-2"}>
                <div>Rs. {totalAmount}</div>
              </td>
            </tr>
            <tr className={" h-[20px]"}>
              <td
                colSpan={1}
                className={
                  "border border-black capitalize font-displaySemiBold bg-gray-300 px-2"
                }
              >
                Comments or Special Instructions
              </td>
              <td colSpan={1}></td>
              <td className={"px-2"}>Tax</td>
              <td className={"border  px-2"}>
                <div>Rs. 0</div>
              </td>
            </tr>
            <tr className={" h-[20px]"}>
              <td
                colSpan={1}
                className={"border border-black px-2 py-1 capitalize"}
              >
                {details?.description}
              </td>
              <td colSpan={1}></td>
              <td className={"px-2"}>Shipping</td>
              <td className={"border px-2"}>
                <div>Rs. 0</div>
              </td>
            </tr>
            <tr className={" h-[20px]"}>
              <td colSpan={2}></td>
              <td className={"px-2"}>Other</td>
              <td className={"border border-collapse border-b-black px-2"}>
                <div>Rs. 0</div>
              </td>
            </tr>
            <tr className={" h-[20px]"}>
              <td colSpan={2}></td>
              <td
                className={" border-t border-black font-displaySemiBold px-2"}
              >
                Total
              </td>
              <td className={" border-t border-black bg-blue-100 px-2"}>
                <div>Rs. {totalAmount}</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className={"flex flex-col items-center gap-1 lowercase  w-full"}>
        <span>
          If you have any questions about the purchase order. please contact
        </span>
        <span className={"capitalize"}>
          [{tenantDetails?.name}, {tenantDetails?.contact_number},{" "}
          {tenantDetails?.email}]
        </span>
      </div>
    </div>
  );
}

export default PurchaseOrderTemplate;
