import React, { useContext, useState } from "react";
import { PageTemplate } from "components";
import { PageLinks } from "constant";
import { Form, Formik } from "formik";
import { OrderFormik } from "../helpers";
import { Steps } from "antd";
import {
  BiddingTab,
  CheckoutTab,
  CourierSelectionTab,
  PackageDetailsTab,
} from "../tabs";
import { OrderContext } from "../context";

function ShipmentRequestPage() {
  const [currentStep, setStep] = useState<0 | 1 | 2 | 3>(0);
  const { requestOrderHandler } = useContext(OrderContext);

  // 0-> bidding
  // 1-> select courier company
  // 2-> package details
  // 3-> Checkout

  const CurrentTabName = (() => {
    switch (currentStep) {
      case 0:
        return "Bidding";
      case 1:
        return "Select Courier Company";
      case 2:
        return "Package Details";
      case 3:
        return "Checkout";
      default:
        return "Bidding";
    }
  })();
  const CurrentTab = (() => {
    switch (currentStep) {
      case 0:
        return <BiddingTab nextStepHandler={() => setStep(1)} />;
      case 1:
        return <CourierSelectionTab nextStepHandler={() => setStep(2)} />;
      case 2:
        return <PackageDetailsTab nextStepHandler={() => setStep(3)} />;
      case 3:
        return <CheckoutTab nextStepHandler={() => setStep(0)} />;
      default:
        return <BiddingTab nextStepHandler={() => setStep(1)} />;
    }
  })();

  const onSubmit = async (values: any) => {
    await requestOrderHandler(values, {
      onSuccess: async () => {
        // navigate(PageLinks.vendor.list);
      },
    });
  };
  return (
    <PageTemplate
      isMobileView
      backLink={PageLinks.dashboard.list}
      title={"Courier Shipment Request"}
    >
      <Formik
        enableReinitialize
        initialValues={OrderFormik.initialValues({})}
        validationSchema={OrderFormik.validationSchema}
        onSubmit={onSubmit}
      >
        <Form className={"flex flex-col gap-5"}>
          <div className={"flex flex-col gap-2"}>
            <Steps
              current={currentStep}
              items={[
                {
                  title: "",
                },
                {
                  title: "",
                },
                {
                  title: "",
                },
                {
                  title: "",
                },
              ]}
            />
            <div className={"flex flex-col gap-1"}>
              <span className={"text-sm"}>Step {currentStep + 1} of 4</span>
              <span className={"font-medium text-xl"}>{CurrentTabName}</span>
            </div>
          </div>

          {CurrentTab}
        </Form>
      </Formik>
    </PageTemplate>
  );
}

export default ShipmentRequestPage;
