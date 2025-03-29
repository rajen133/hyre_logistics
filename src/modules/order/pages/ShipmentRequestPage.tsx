import React, { useContext, useState } from "react";
import { PageTemplate } from "components";
import { PageLinks } from "constant";
import { Form, Formik } from "formik";
import { OrderFormik, StepEnum } from "../helpers";
import { Steps } from "antd";
import { BiddingTab, CheckoutTab, PackageDetailsTab } from "../tabs";
import { OrderContext } from "../context";
import { useQueryParams } from "hooks";

function ShipmentRequestPage() {
  const [currentStep, setStep] = useState<StepEnum>(StepEnum.BIDDING);
  const { requestOrderHandler } = useContext(OrderContext);
  const { goToActivityDetails } = useQueryParams();

  const CurrentTabName = (() => {
    switch (currentStep) {
      case StepEnum.BIDDING:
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
      onSuccess: async (res) => {
        // navigate(PageLinks.vendor.list);
        goToActivityDetails(res?._id);
      },
    });
  };
  return (
    <PageTemplate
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
              responsive={false}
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
              ]}
            />
            <div className={"flex flex-col gap-1"}>
              <span className={"text-sm"}>Step {currentStep + 1} of 3</span>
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
