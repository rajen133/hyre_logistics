import React from "react";
import EditCourierRateForm from "./EditCourierRateForm";

type ViewCourierRateFormProps = {
  forceView?: boolean;
};

const ViewCourierRateForm = ({ forceView = true }: ViewCourierRateFormProps) => {
  return (
    <EditCourierRateForm
      forceView={forceView}
      showVendorInput={false}
      allowCreate={false}
      allowManage={false}
    />
  );
};

export default ViewCourierRateForm;
