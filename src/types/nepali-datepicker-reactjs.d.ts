declare module "@sbmdkl/nepali-datepicker-reactjs" {
  import type { ComponentType, CSSProperties } from "react";

  export type NepaliDatePickerValue = {
    bsDate: string;
    adDate: string;
    formatedDate?: string;
  };

  export interface NepaliDatePickerProps {
    className?: string;
    defaultDate?: string;
    dateFormat?: string;
    language?: "en" | "ne";
    minDate?: string;
    maxDate?: string;
    onChange?: (value: NepaliDatePickerValue) => void;
    style?: CSSProperties;
    theme?: "red" | "blue" | "green" | "dark" | "deepdark" | "default";
    hideDefaultValue?: boolean;
    placeholder?: string;
  }

  const Calendar: ComponentType<NepaliDatePickerProps>;

  export default Calendar;
}
