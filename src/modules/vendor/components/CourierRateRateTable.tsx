import React, { useMemo } from "react";
import { MyButton, MyInput, MyVirtualizeTable } from "components";
import { CourierRateFormik } from "../helpers";
import { AppIconType, CourierRateType, ICourierRateCharge } from "interfaces";

type CourierRateRateTableProps = {
  parentFieldName: string;
  viewOnly?: boolean;
  rateSlab: ICourierRateCharge[];
  insert: (index: number, value: ICourierRateCharge) => void;
  remove: (index: number) => void;
  containerClassName?: string;
};

const CourierRateRateTable = ({
  parentFieldName,
  viewOnly,
  rateSlab,
  insert,
  remove,
  containerClassName,
}: CourierRateRateTableProps) => {
  const formIndexName = parentFieldName;
  const Headers = [
    "S.N",
    "Min. KG.",
    "Max. KG.",
    "Charge (Rs.)",
    "Commission (Rs.)",
    "Rate Type",
    "Handling Free?",
    !viewOnly && "Action",
  ];
  return useMemo(() => {
    return (
      <div className={containerClassName || "h-[40vh] overflow-scroll"}>
        <MyVirtualizeTable
          data={rateSlab}
          headers={Headers}
          tableRows={(index) => {
            return (
              <>
                <td className={"p-2"}>
                  <span>{index + 1}.</span>
                </td>
                <td className={"p-2"}>
                  <MyInput
                    inputType="number"
                    disabled={viewOnly}
                    placeholder="eg: 1"
                    name={`${formIndexName}.rateSlab.${index}.minKG`}
                  />
                </td>
                <td>
                  <MyInput
                    inputType="number"
                    placeholder="eg: 2"
                    disabled={viewOnly}
                    name={`${formIndexName}.rateSlab.${index}.maxKG`}
                  />
                </td>
                <td>
                  <MyInput
                    disabled={viewOnly}
                    inputType="number"
                    placeholder="eg: 10"
                    name={`${formIndexName}.rateSlab.${index}.charge`}
                  />
                </td>
                <td>
                  <MyInput
                    inputType="number"
                    disabled={viewOnly}
                    placeholder="eg: 10"
                    name={`${formIndexName}.rateSlab.${index}.commission`}
                  />
                </td>
                <td>
                  <MyInput
                    disabled={viewOnly}
                    name={`${formIndexName}.rateSlab.${index}.rateType`}
                    inputType="select"
                    options={[
                      { label: "Flat", value: CourierRateType.FLAT },
                      {
                        label: "Per. KG.",
                        value: CourierRateType.PER_KG,
                      },
                    ]}
                  />
                </td>
                <td>
                  <div className="flex justify-center">
                    <MyInput
                      disabled={viewOnly}
                      name={`${formIndexName}.rateSlab.${index}.freeHandlingCharge`}
                      inputType="checkbox"
                    />
                  </div>
                </td>
                {!viewOnly && (
                  <td>
                    <div className="flex items-center gap-2">
                      <MyButton
                        variant="outlined"
                        onClick={() => insert(index + 1, CourierRateFormik.rateValues())}
                        iconType={AppIconType.ADD}
                      />
                      {index !== 0 && (
                        <MyButton
                          color="danger"
                          variant="outlined"
                          onClick={() => remove(index)}
                          iconType={AppIconType.DELETE}
                        />
                      )}
                    </div>
                  </td>
                )}
              </>
            );
          }}
        />
      </div>
    );
  }, [containerClassName, parentFieldName, rateSlab?.length, viewOnly]);
};

export default CourierRateRateTable;
