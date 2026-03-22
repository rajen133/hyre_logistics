import React from "react";
import { MyVirtualizeTable } from "components";
import { CourierRateType, ICourierRateCharge } from "interfaces";

type CourierRateRateSlabViewTableProps = {
  rateSlab: ICourierRateCharge[];
  containerClassName?: string;
};

const CourierRateRateSlabViewTable = ({
  rateSlab,
  containerClassName,
}: CourierRateRateSlabViewTableProps) => {
  return (
    <div className={containerClassName || "h-[40vh] overflow-scroll"}>
      <MyVirtualizeTable
        data={rateSlab}
        headers={[
          "S.N",
          "Min. KG.",
          "Max. KG.",
          "Charge (Rs.)",
          "Commission (Rs.)",
          "Rate Type",
          "Handling Free?",
        ]}
        tableRows={(index) => {
          const row = rateSlab?.[index];
          return (
            <>
              <td className={"p-2"}>{index + 1}.</td>
              <td className={"p-2"}>{row?.minKG ?? "-"}</td>
              <td className={"p-2"}>{row?.maxKG ?? "-"}</td>
              <td className={"p-2"}>{row?.charge ?? "-"}</td>
              <td className={"p-2"}>{row?.commission ?? "-"}</td>
              <td className={"p-2"}>
                {row?.rateType === CourierRateType.PER_KG ? "Per. KG." : "Flat"}
              </td>
              <td className={"p-2"}>{row?.freeHandlingCharge ? "Yes" : "No"}</td>
            </>
          );
        }}
      />
    </div>
  );
};

export default CourierRateRateSlabViewTable;
