import { SVGProps } from "react";
const RollbackIcon = ({
  fill = "#EC5B13",
  ...props
}: SVGProps<SVGSVGElement> & { fill?: string }) => {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clip-path="url(#clip0_1263_969)">
        <path d="M9 4.5H7.875V10.125H12.375V9H9V4.5Z" fill={fill} />
        <path
          d="M9 0C5.625 0 2.7 1.8 1.2375 4.6125L0 3.375V7.875H4.5L2.8125 6.1875C3.9375 3.9375 6.3 2.25 9 2.25C12.7125 2.25 15.75 5.2875 15.75 9C15.75 12.7125 12.7125 15.75 9 15.75C6.975 15.75 5.175 14.85 3.9375 13.3875L2.25 14.85C3.825 16.7625 6.3 18 9 18C13.95 18 18 13.95 18 9C18 4.05 13.95 0 9 0Z"
          fill={fill}
        />
      </g>
      <defs>
        <clipPath id="clip0_1263_969">
          <rect width="18" height="18" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default RollbackIcon;
