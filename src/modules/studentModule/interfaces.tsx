export interface StudentFormStepperInterface {
  name: string;
  placeholder: string;
  step: number;
  formValues: {
    [key: string]: any;
  };
}
