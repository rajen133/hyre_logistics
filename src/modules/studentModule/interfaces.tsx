export interface FormStepperInterface {
  name: string;
  step: number;
  formValues: {
    [key: string]: any;
  };
}
