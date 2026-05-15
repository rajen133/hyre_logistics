import React, { useContext, useState } from "react";
import { IOrder } from "interfaces";
import { MyButton, MyModal } from "components";
import { Form, Formik } from "formik";
import { ConsigneeForm, PickupAgentForm, PickupDetailsForm, ShipperForm } from "./Forms";
import { getEditableFields } from "../helpers";
import { OrderContext, useAppContext } from "context";
import {
  AssignRiderValidationSchema,
  AssignRiderValues,
  ConsigneeValidationSchema,
  ConsigneeValues,
  PickupDetailsValidationSchema,
  PickupDetailsValues,
  ShipperValidationSchema,
  ShipperValues,
} from "../formikValues";
import { useAuthorization } from "hooks";
import { useParams, useSearchParams } from "react-router-dom";
import { QueryNames, ParamsNames } from "interfaces";
import { ActivityContext } from "../context";

interface IProps {
  editType: "pickupDetails" | "consignee" | "shipper" | "vendorPackages" | "pickupAgent";
  details: IOrder;
}
function PackageEditComponent({ details, editType }: IProps) {
  const [isOpen, setOpen] = useState(false);
  const { editHandler, getDetailsHandler: getOrderDetailsHandler } = useContext(OrderContext);
  const { getDetailsHandler: getActivityDetailsHandler } = useContext(ActivityContext);
  const { isAuthenticated } = useAppContext();
  const { isUser } = useAuthorization();
  const params = useParams<ParamsNames>();
  const [query] = useSearchParams();
  const detailsId = params?.ID || query?.get(QueryNames.ID);
  const {
    isConsigneeEditable,
    isShipperEditable,
    isAssignedRiderEditable,
    isPickupDetailsEditable,
  } = getEditableFields(details?.status);
  const CurrentFormDetails = () => {
    switch (editType) {
      case "consignee":
        return {
          Element: <ConsigneeForm country={details?.destinationCountry} />,
          title: "Edit Receiver",
          isEditable: isConsigneeEditable && isAuthenticated,
          initialValue: ConsigneeValues(details?.consignee),
          validationSchema: ConsigneeValidationSchema,
        };
      case "shipper":
        return {
          Element: <ShipperForm country={details?.sourceCountry} />,
          title: "Edit Sender",
          isEditable: isShipperEditable && isAuthenticated,
          initialValue: ShipperValues(details?.shipper),
          validationSchema: ShipperValidationSchema,
        };
      case "pickupDetails":
        return {
          Element: <PickupDetailsForm />,
          title: "Edit Pickup",
          isEditable: isPickupDetailsEditable && isAuthenticated,
          initialValue: PickupDetailsValues({
            isSelfDrop: details?.isSelfDrop,
            pickupTimeSlot: details?.pickupTimeSlot,
            specialInstructionByCustomer: details?.specialInstructionByCustomer,
            itemsCustomer: details?.itemsCustomer,
          }),
          validationSchema: PickupDetailsValidationSchema,
        };
      case "pickupAgent":
        return {
          Element: <PickupAgentForm />,
          title: "Edit Pickup Agent",
          isEditable: isAssignedRiderEditable && isAuthenticated,
          initialValue: AssignRiderValues(details?.pickupAgent),
          validationSchema: AssignRiderValidationSchema,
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

  const onSubmit = async (values: any) => {
    await editHandler(values, {
      onSuccess: async () => {
        if (isUser && detailsId) {
          await getActivityDetailsHandler(detailsId);
        } else {
          await getOrderDetailsHandler(details?._id);
        }
        setOpen(false);
      },
    });
  };

  const { isEditable, initialValue, Element, title, validationSchema } = CurrentFormDetails();
  if (!isEditable) return <></>;
  return (
    <div>
      <div
        className={"cursor-pointer text-blue-500 text-sm font-medium"}
        onClick={() => setOpen(true)}
      >
        Edit
      </div>
      {isOpen && (
        <MyModal onCancel={() => setOpen(false)} title={title}>
          <Formik
            enableReinitialize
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
