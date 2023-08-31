export interface NameValueTextInterface {
  name: string;
  value: string | number | JSX.Element | JSX.Element[];
  nameStyle?: string;
  valueStyle?: string;
  containerStyle?: string;
  isLoading?: boolean;
  alignDirection?: "col" | "row";
  onValueClickHandler?();
}

export interface UserTableProfileInterface {
  details: {
    firstName: string;
    middleName: string;
    lastName: string;
    profile: string;
  };
  onClick?();
}
