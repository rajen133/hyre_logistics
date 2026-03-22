import React from "react";
import { FullscreenOutlined } from "@ant-design/icons";
import { FieldArray, useFormikContext } from "formik";
import { Tooltip } from "antd";
import { MyButton, MyModal } from "components";
import { ICourierRateCharge } from "interfaces";
import { useSearchParams } from "react-router-dom";
import { CourierRateFormik } from "../helpers";
import CourierRateRateTable from "./CourierRateRateTable";
import CourierRateRateSlabViewTable from "./CourierRateRateSlabViewTable";

type CourierRateRateSlabModalTriggerProps = {
  parentFieldName: string;
  rateSlab: ICourierRateCharge[];
  allowEdit?: boolean;
  title?: string;
};

const CourierRateRateSlabModalTrigger = ({
  parentFieldName,
  rateSlab,
  allowEdit,
  title = "Rate Slab",
}: CourierRateRateSlabModalTriggerProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { dirty, isSubmitting, submitForm } = useFormikContext();
  const isOpen = searchParams.get("rateSlab") === "fullscreen";

  const openModal = () => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set("rateSlab", "fullscreen");
        return next;
      },
      { replace: true }
    );
  };

  const closeModal = () => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete("rateSlab");
        return next;
      },
      { replace: true }
    );
  };

  return (
    <>
      <Tooltip title="Open full screen">
        <button
          type="button"
          onClick={openModal}
          className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-white p-2 text-gray-600 hover:bg-gray-50"
        >
          <FullscreenOutlined />
        </button>
      </Tooltip>
      {isOpen && (
        <MyModal
          width="96vw"
          onCancel={closeModal}
          title={
            <div className="flex items-center justify-between gap-4 pr-8">
              <span className="text-lg font-semibold text-gray-900">{title}</span>
              {allowEdit && (
                <MyButton
                  size="middle"
                  name="Save Changes"
                  onClick={() => submitForm()}
                  loading={isSubmitting}
                  disabled={!dirty || isSubmitting}
                />
              )}
            </div>
          }
          style={{ top: 12, paddingBottom: 0 }}
          styles={{
            body: {
              height: "calc(100vh - 120px)",
              overflow: "hidden",
            },
          }}
        >
          <div className="h-full">
            {allowEdit ? (
              <FieldArray name={`${parentFieldName}.rateSlab`}>
                {({ insert, remove }) => (
                  <CourierRateRateTable
                    parentFieldName={parentFieldName}
                    rateSlab={rateSlab}
                    insert={insert}
                    remove={remove}
                    viewOnly={false}
                    containerClassName="h-[calc(100vh-220px)] overflow-scroll"
                  />
                )}
              </FieldArray>
            ) : (
              <CourierRateRateSlabViewTable
                rateSlab={rateSlab}
                containerClassName="h-[calc(100vh-220px)] overflow-scroll"
              />
            )}
          </div>
        </MyModal>
      )}
    </>
  );
};

export default CourierRateRateSlabModalTrigger;
