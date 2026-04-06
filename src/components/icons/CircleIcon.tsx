import { SVGProps } from "react";
const CircleIcon = ({ ...props }: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect x="1" y="1" width="14" height="14" rx="7" fill="white" />
      <rect x="1" y="1" width="14" height="14" rx="7" stroke="#F59E0B" stroke-width="2" />
      <rect x="5" y="5" width="6" height="6" rx="3" fill="#F59E0B" />
    </svg>
  );
};

export default CircleIcon;
