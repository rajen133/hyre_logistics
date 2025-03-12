import {
  IBidding,
  IBiddingDeliveryOptions,
  IOrderItems,
  IUserPackageOrderPayload,
  PackageStatusEnum,
} from "interfaces";
import * as yup from "yup";
export enum StepEnum {
  "BIDDING" = 0,
  "COURIER_SELECTION" = 1,
  "PACKAGE_DETAILS" = 2,
  "CHECKOUT" = 3,
}

export const OrderFormik = {
  orderItemsValues: (values?: Partial<IOrderItems>) => ({
    commodity: values?.commodity || [],
    description: values?.description,
    length: values?.length,
    breadth: values?.breadth,
    height: values?.height,
    weight: values?.weight,
  }),
  initialValues: (values?: Partial<IUserPackageOrderPayload>) => {
    return {
      vendor: values?.vendor,
      deliveryType: values?.deliveryType,
      sourceCountry: values?.sourceCountry,
      destinationCountry: values?.destinationCountry,
      isSelfDrop: values?.isSelfDrop || false,
      pickupTimeSlot: values?.pickupTimeSlot,
      consignee: {
        profile: values?.consignee?.profile,
      },
      itemsCustomer:
        values?.itemsCustomer?.map((e) => OrderFormik.orderItemsValues()) || [],
      shipper: {
        phone: values?.shipper?.phone,
        name: values?.shipper?.name,
        address: values?.shipper?.address,
      },
      specialInstructionByCustomer: values?.specialInstructionByCustomer,
    };
  },
  biddingValidationSchema: yup.object().shape({
    sourceCountry: yup.string().required(" "),
    destinationCountry: yup.string().required(" "),
    weight: yup.number().required(" "),
  }),
  customerItemValidationSchema: yup.object().shape({
    commodity: yup?.array().of(yup.string()).min(1, " "),
    description: yup?.string().required(" "),
    length: yup?.number().min(0, " ").required(" "),
    height: yup?.number().min(0, " ").required(" "),
    breadth: yup?.number().min(0, " ").required(" "),
    weight: yup?.number().min(0, " ").required(" "),
  }),
  validationSchema: yup.object().shape({
    isSelfDrop: yup.boolean(),
    vendor: yup.string().required(" "),
    deliveryType: yup.string().required(" "),
    sourceCountry: yup.string().required(" "),
    destinationCountry: yup.string().required(" "),
    pickupTimeSlot: yup
      .string()
      .when("isSelfDrop", ([isSelfDrop], schema, options) => {
        if (isSelfDrop) {
          return schema;
        }
        return schema.required(" ");
      }),
    consignee: yup.object().shape({
      profile: yup?.string().required(" "),
    }),
    itemsCustomer: yup.array(),
    shipper: yup.object().shape({
      phone: yup?.string().required(" "),
      name: yup?.string().required(" "),
      address: yup?.string().required(" "),
    }),
    specialInstructionByCustomer: yup?.string().required(" "),
  }),
};

export const getBiddingDetails = (
  vendor: string,
  deliveryType: string,
  bidding: Partial<IBidding>[],
) => {
  let vendorDetails: Partial<IBidding> | undefined;
  let packageDetails: IBiddingDeliveryOptions | undefined;

  for (const e of bidding || []) {
    if (!vendorDetails && e?.vendor?._id === vendor) {
      vendorDetails = e;
    }
    if (!packageDetails) {
      packageDetails = e?.deliveryOptions?.find(
        (d) => d?.deliveryType?._id === deliveryType,
      );
    }
    if (vendorDetails && packageDetails) break; // Exit early when both values are found
  }

  return { vendorDetails, packageDetails };
};

export const calculatePackageWeight = (formValue: IUserPackageOrderPayload) => {
  return formValue?.itemsCustomer?.reduce((previousValue, currentValue) => {
    return previousValue + currentValue?.weight;
  }, 0);
};

export const PackageStatusLabels: Record<
  PackageStatusEnum,
  {
    label: string;
    confirmationMessage: string;
    description: string;
  }
> = {
  [PackageStatusEnum.SHIPMENT_QUERY]: {
    label: "Inquire",
    confirmationMessage:
      "Are you sure you want to inquire about this shipment?",
    description:
      "This action allows you to inquire about shipment details before placing an order.",
  },
  [PackageStatusEnum.SHIPMENT_ORDERED]: {
    label: "Place Order",
    confirmationMessage: "Do you want to place an order for this shipment?",
    description:
      "This action confirms that the order for the shipment has been placed.",
  },
  [PackageStatusEnum.SHIPMENT_ACCEPTED_HYRE]: {
    label: "Accept by Hyre",
    confirmationMessage:
      "Are you sure you want to accept this shipment as Hyre?",
    description:
      "This action confirms that Hyre has accepted responsibility for the shipment.",
  },
  [PackageStatusEnum.SHIPMENT_ACCEPTED_VENDOR]: {
    label: "Accept by Vendor",
    confirmationMessage:
      "Do you want to confirm that the vendor has accepted this shipment?",
    description:
      "This action confirms that the vendor has accepted the shipment and will process it.",
  },
  [PackageStatusEnum.SHIPMENT_PICKUP_ASSIGN]: {
    label: "Assign Pickup",
    confirmationMessage: "Do you want to assign a rider for pickup?",
    description:
      "This action assigns a rider to pick up the shipment from the origin location.",
  },
  [PackageStatusEnum.SHIPMENT_DROPPED]: {
    label: "Drop Off",
    confirmationMessage:
      "Are you sure you want to mark this shipment as dropped off?",
    description:
      "This action indicates that the shipment has been dropped off at the destination or facility.",
  },
  [PackageStatusEnum.SHIPMENT_BOOKED]: {
    label: "Book Shipment",
    confirmationMessage:
      "Do you want to book this shipment? After booking, no further edits or price changes will be allowed.",
    description:
      "This action finalizes the shipment details and locks further modifications.",
  },
  [PackageStatusEnum.IN_WAREHOUSE_FACILITY]: {
    label: "Store in Warehouse",
    confirmationMessage: "Do you want to store this shipment in the warehouse?",
    description: "This action places the shipment in a warehouse for storage.",
  },
  [PackageStatusEnum.SHIPMENT_DISPATCHED_TO_FORWARDER]: {
    label: "Dispatch to Forwarder",
    confirmationMessage:
      "Are you sure you want to dispatch this shipment to the forwarder?",
    description:
      "This action sends the shipment to the forwarding agent for further processing.",
  },
  [PackageStatusEnum.SHIPMENT_UNDER_CUSTOM_CLEARANCE]: {
    label: "Start Customs Clearance",
    confirmationMessage:
      "Do you want to start the customs clearance process for this shipment?",
    description:
      "This action initiates the process of clearing the shipment through customs.",
  },
  [PackageStatusEnum.SHIPMENT_IN_CUSTOMS_WAREHOUSE]: {
    label: "Hold in Customs",
    confirmationMessage:
      "Do you want to hold this shipment in the customs warehouse?",
    description:
      "This action places the shipment in a customs warehouse for inspection or further processing.",
  },
  [PackageStatusEnum.SHIPMENT_DEPARTED]: {
    label: "Depart Origin",
    confirmationMessage:
      "Do you want to mark this shipment as departed from the origin?",
    description:
      "This action indicates that the shipment has left the origin facility.",
  },
  [PackageStatusEnum.SHIPMENT_IN_TRANSIT]: {
    label: "Mark as In Transit",
    confirmationMessage: "Do you want to mark this shipment as in transit?",
    description:
      "This action shows that the shipment is currently being transported.",
  },
  [PackageStatusEnum.SHIPMENT_DEPARTED_TRANSIT]: {
    label: "Depart from Transit Hub",
    confirmationMessage:
      "Are you sure you want to mark this shipment as departed from the transit hub?",
    description:
      "This action indicates that the shipment has left the transit hub and is en route to the next location.",
  },
  [PackageStatusEnum.SHIPMENT_ARRIVED_DESTINATION]: {
    label: "Mark as Arrived",
    confirmationMessage:
      "Do you want to mark this shipment as arrived at the destination?",
    description:
      "This action confirms that the shipment has reached its final destination.",
  },
  [PackageStatusEnum.SHIPMENT_UNDER_DESTINATION_CUSTOMS_CLEARANCE]: {
    label: "Start Destination Clearance",
    confirmationMessage:
      "Do you want to start the destination customs clearance for this shipment?",
    description:
      "This action begins the customs clearance process at the destination.",
  },
  [PackageStatusEnum.SHIPMENT_IN_DESTINATION_WAREHOUSE]: {
    label: "Store at Destination",
    confirmationMessage:
      "Do you want to store this shipment at the destination warehouse?",
    description:
      "This action places the shipment in storage at the destination facility.",
  },
  [PackageStatusEnum.OUT_FOR_DELIVERY]: {
    label: "Start Delivery",
    confirmationMessage:
      "Are you sure you want to start the delivery process for this shipment?",
    description:
      "This action initiates the last-mile delivery to the customer.",
  },
  [PackageStatusEnum.SHIPMENT_DELIVERED]: {
    label: "Mark as Delivered",
    confirmationMessage: "Do you want to mark this shipment as delivered?",
    description:
      "This action confirms that the shipment has been delivered to the customer.",
  },
  [PackageStatusEnum.REJECTED_HYRE]: {
    label: "Reject by Hyre",
    confirmationMessage:
      "Are you sure you want to reject this shipment as Hyre?",
    description: "This action indicates that Hyre has rejected the shipment.",
  },
  [PackageStatusEnum.REJECTED_VENDOR]: {
    label: "Reject by Vendor",
    confirmationMessage:
      "Do you want to reject this shipment on behalf of the vendor?",
    description: "This action shows that the vendor has rejected the shipment.",
  },
  [PackageStatusEnum.CANCELLED]: {
    label: "Cancel Shipment",
    confirmationMessage:
      "Are you sure you want to cancel this shipment? This action cannot be undone.",
    description: "This action permanently cancels the shipment request.",
  },
};
