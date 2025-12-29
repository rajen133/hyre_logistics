import { Helmet } from "react-helmet-async";
import { PageHelmetProps } from "src/interfaces/pageHelmet.interface";
export const PageHelmet = ({ title }: PageHelmetProps) => {
  return (
    <Helmet>
      <title>{title} </title>
    </Helmet>
  );
};

export default PageHelmet;
