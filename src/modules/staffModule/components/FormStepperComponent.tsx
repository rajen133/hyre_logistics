import React, { useEffect, useState } from "react";
import { StaffFormStepper } from "../helpers";
import { useFormikContext } from "formik";
import {
  StudentInterface,
  FormStepperInterface,
  StaffInterface,
} from "interfaces";
interface PropsInterface {
  activeStep: number;
  setActiveStep(index: number);
  totalStep?: number;
}
function FormStepperComponent({ activeStep, setActiveStep }: PropsInterface) {
  const [visitedSteps, setVisitedSteps] = useState<number[]>([]);
  const setVisitedStepsHandler = (name: number) => {
    setVisitedSteps((e) => {
      if (!e?.includes(name)) {
        return [...visitedSteps, name];
      } else {
        return e;
      }
    });
  };
  return (
    <div className={`grid grid-cols-6 bg-white rounded-md p-4 gap-2`}>
      {StaffFormStepper?.map((e, key) => {
        let isActive = e?.step === activeStep;
        return (
          <StepperCard
            key={key}
            details={e}
            setVisitedTabHandler={setVisitedStepsHandler}
            isActive={isActive}
            setActiveStep={setActiveStep}
            visitedSteps={visitedSteps}
          />
        );
      })}
    </div>
  );
}
function StepperCard({
  isActive,
  setActiveStep,
  details,
  visitedSteps,
  setVisitedTabHandler,
}: {
  isActive: boolean;
  details: FormStepperInterface;
  setActiveStep(index: number);
  visitedSteps: number[];
  setVisitedTabHandler(steps: number);
}) {
  const { errors, touched } = useFormikContext<StaffInterface>();
  const { dirty } = useFormikContext();

  let haveError = false;
  let haveAlert = false;
  let haveVisited = visitedSteps?.includes(details?.step) && dirty;
  Object.keys(details?.formValues).forEach((e) => {
    if (errors.hasOwnProperty(e)) {
      haveAlert = true;
      if (touched.hasOwnProperty(e)) {
        haveError = true;
      }
    }
  });
  haveAlert = haveAlert && haveVisited && dirty;
  useEffect(() => {
    if (isActive) {
      setVisitedTabHandler(details?.step);
    }
  }, [isActive, haveAlert]);
  return (
    <div
      className={"flex flex-col gap-2 h-full cursor-pointer"}
      onClick={() => setActiveStep(details?.step)}
    >
      <div className={"grid grid-cols-12 items-center gap-2"}>
        <div
          className={` flex items-center justify-center z-10 text-[12px] border-2  h-[22px] w-[22px] rounded-full ${
            isActive
              ? "border-blue-500 bg-blue-500 text-white"
              : haveError
              ? "border-red-500 bg-white text-red-500"
              : haveAlert
              ? "border-yellow-300 bg-yellow-300 text-white"
              : haveVisited
              ? "border-green-500 bg-green-500 text-white"
              : "border-gray-200 bg-white text-gray-200"
          }`}
        >
          {details?.step + 1}
        </div>
        <div
          className={`col-span-11 h-[2px] overflow-hidden  rounded-md ${
            isActive
              ? "bg-blue-500"
              : haveError
              ? "bg-red-500"
              : haveAlert
              ? "bg-yellow-300"
              : haveVisited
              ? "bg-green-500"
              : "bg-gray-200"
          }`}
        ></div>
      </div>
      <div className={" flex flex-col cursor-pointer justify-start"}>
        <span
          className={`font-black text-[14px] ${
            isActive
              ? "text-blue-500"
              : haveError
              ? "text-red-500"
              : haveAlert
              ? "text-yellow-300"
              : haveVisited
              ? "text-green-500"
              : "text-gray-400"
          }`}
        >
          {details?.name}
        </span>
      </div>
    </div>
  );
}
export default FormStepperComponent;
