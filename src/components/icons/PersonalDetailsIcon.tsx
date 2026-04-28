import { SVGProps } from "react";
const PersonalDetailsIcon = (SVGProps: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...SVGProps}
    >
      <rect x="0.5" y="0.5" width="55" height="55" rx="27.5" fill="white" />
      <rect x="0.5" y="0.5" width="55" height="55" rx="27.5" stroke="#E2E8F0" />
      <path
        d="M32 23C32 25.2077 30.2077 27 28 27C25.7923 27 24 25.2077 24 23C24 20.7923 25.7923 19 28 19C30.2077 19 32 20.7923 32 23V23M28 30C24.1366 30 21 33.1366 21 37H35C35 33.1366 31.8634 30 28 30V30"
        stroke="#94A3B8"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default PersonalDetailsIcon;
