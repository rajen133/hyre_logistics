import { SVGProps } from "react";
const ReviewIcon = (SVGProps: SVGProps<SVGSVGElement>) => {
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
        d="M25 28.0003L27 30.0003L31 26.0003M36.618 21.9843C33.4561 22.1523 30.3567 21.0589 28 18.9443C25.6433 21.0589 22.5439 22.1523 19.382 21.9843C19.1275 22.9694 18.9992 23.9829 19 25.0003C19 30.5913 22.824 35.2903 28 36.6223C33.176 35.2903 37 30.5923 37 25.0003C37 23.9583 36.867 22.9483 36.618 21.9843Z"
        stroke="#94A3B8"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default ReviewIcon;
