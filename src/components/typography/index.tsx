import { lazy } from "react";

const NameValueComponent = lazy(() => import("./NameValueComponent"));
const UserTableProfile = lazy(() => import("./UserTableProfile"));
const FormStepperComponent = lazy(() => import("./FormStepperComponent"));
const DisplayImageComponent = lazy(() => import("./DisplayImageComponent"));

export {
  NameValueComponent,
  UserTableProfile,
  FormStepperComponent,
  DisplayImageComponent,
};
