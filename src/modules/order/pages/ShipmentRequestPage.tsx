import React, { useContext, useState } from "react";
import { PageTemplate } from "components";
import { PageLinks } from "constant";
import { Form, Formik } from "formik";
import { OrderFormik, StepEnum } from "../helpers";
import { Steps } from "antd";
import {
  BiddingTab,
  CheckoutTab,
  CourierSelectionTab,
  PackageDetailsTab,
} from "../tabs";
import { OrderContext } from "../context";

function ShipmentRequestPage() {
  const [currentStep, setStep] = useState<StepEnum>(StepEnum.BIDDING);
  const { requestOrderHandler } = useContext(OrderContext);

  const CurrentTabName = (() => {
    switch (currentStep) {
      case StepEnum.BIDDING:
        return "Bidding";
      case StepEnum.COURIER_SELECTION:
        return "Select Courier Company";
      case StepEnum.PACKAGE_DETAILS:
        return "Package Details";
      case StepEnum.CHECKOUT:
        return "Checkout";
      default:
        return "Bidding";
    }
  })();
  const CurrentTab = (() => {
    switch (currentStep) {
      case StepEnum.BIDDING:
        return <BiddingTab nextStepHandler={(index) => setStep(index)} />;
      case StepEnum.COURIER_SELECTION:
        return (
          <CourierSelectionTab nextStepHandler={(index) => setStep(index)} />
        );
      case StepEnum.PACKAGE_DETAILS:
        return (
          <PackageDetailsTab nextStepHandler={(index) => setStep(index)} />
        );
      case StepEnum.CHECKOUT:
        return <CheckoutTab nextStepHandler={(index) => setStep(index)} />;
      default:
        return <BiddingTab nextStepHandler={(index) => setStep(index)} />;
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
