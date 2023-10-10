export interface FormConcludeButtonInterface {
  size?: "sm" | "md" | "lg";
  isEdit?: boolean;
  haveSubmitButton?: boolean;
  haveCancelButton?: boolean;
  submitButton?: {
    title?: string;
    isLoading?: boolean;
    handler?();
    disable?: boolean;
    type?: HTMLButtonElement["type"];
  };
  cancelButton?: {
    title?: string;
    handler?();
    disable?: boolean;
    type?: HTMLButtonElement["type"];
  };
}
