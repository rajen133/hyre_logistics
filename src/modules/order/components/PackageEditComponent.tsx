import React, { useContext, useState } from "react";
import { AppIconType, IOrder } from "interfaces";
import { getIconsHandler } from "utils";
import { MyButton, MyModal } from "components";
import { Form, Formik } from "formik";
import {
  ConsigneeForm,
  PackageForm,
  PickupAgentForm,
  PickupDetailsForm,
  ShipperForm,
} from "./Forms";
import { getEditableFields, OrderFormik } from "../helpers";
import { OrderContext } from "../context";

interface IProps {
  editType:
    | "pickupDetails"
    | "consignee"
    | "shipper"
    | "vendorPackages"
    | "pickupAgent";
  details: IOrder;
}
function PackageEditComponent({ details, editType }: IProps) {
  const [isOpen, setOpen] = useState(false);
  const EditIcon = getIconsHandler(AppIconType.EDIT);
  const { editHandler, getDetailsHandler } = useContext(OrderContext);
  const {
    isConsigneeEditable,
    isShipperEditable,
    isAssignedRiderEditable,
    isPackageEditable,
    isPickupDetailsEditable,
  } = getEditableFields(details?.status);
  const CurrentFormDetails = () => {
    switch (editType) {
      case "consignee":
        return {
          Element: <ConsigneeForm />,
          title: "Edit consignee details",
          isEditable: isConsigneeEditable,
          initialValue: OrderFormik.consigneeValues(details?.consignee),
          validationSchema: OrderFormik.consigneeValidationSchema,
        };
      case "shipper":
        return {
          Element: <ShipperForm />,
          title: "Edit shipper details",
          isEditable: isShipperEditable,
          initialValue: OrderFormik.shipperValues(details?.shipper),
          validationSchema: OrderFormik.shipperValidationSchema,
        };
      case "pickupDetails":
        return {
          Element: <PickupDetailsForm />,
          title: "Edit pickup details",
          isEditable: isPickupDetailsEditable,
          initialValue: OrderFormik.pickupDetailsValues({
            isSelfDrop: details?.isSelfDrop,
            pickupTimeSlot: details?.pickupTimeSlot,
            specialInstructionByCustomer: details?.specialInstructionByCustomer,
          }),
          validationSchema: OrderFormik.pickupDetailsValidationSchema,
        };
      case "pickupAgent":
        return {
          Element: <PickupAgentForm />,
          title: "Edit Rider Details",
          isEditable: isAssignedRiderEditable,
          initialValue: OrderFormik.assignRiderValue(details?.pickupAgent),
          validationSchema: OrderFormik.assignRiderValidationSchema,
        };
      case "vendorPackages":
        return {
          Element: <PackageForm />,
          title: "Edit packages",
          isEditable: isPackageEditable,
          initialValue: {}, // TODO: update it.
          validationSchema: undefined,
        };
      default:
        return {
          Element: <></>,
          title: "",
          isEditable: false,
          initialValue: {},
          validationSchema: undefined,
        };
    }
  };

  // TODO: validation schema, validate can edit,
  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        await getDetailsHandler(values?._id);
        setOpen(false);
      },
    });
  };

  const { isEditable, initialValue, Element, title, validationSchema } =
    CurrentFormDetails();
  if (!isEditable) return <></>;
  return (
    <div>
      <div
        className={"cursor-pointer text-gray-500"}
        onClick={() => setOpen(true)}
      >
        <EditIcon />
      </div>
      {isOpen && (
        <MyModal onCancel={() => setOpen(false)} title={title}>
          <Formik
            validationSchema={validationSchema}
            initialValues={{
              _id: details?._id,
              ...initialValue,
            }}
            onSubmit={onSubmit}
          >
            <Form className={"flex flex-col gap-2"}>
              {Element}
              <MyButton block htmlType={"submit"} name={"Submit"} />
            </Form>
          </Formik>
        </MyModal>
      )}
    </div>
  );
}

export default PackageEditComponent;
