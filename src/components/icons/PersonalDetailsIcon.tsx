import { SVGProps } from "react";
const PersonalDetailsIcon = (SVGProps: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="16"
      height="20"
      viewBox="0 0 16 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...SVGProps}
    >
      <path
        d="M11.75 4.75C11.75 6.95766 9.95766 8.75 7.75 8.75C5.54234 8.75 3.75 6.95766 3.75 4.75C3.75 2.54234 5.54234 0.75 7.75 0.75C9.95766 0.75 11.75 2.54234 11.75 4.75V4.75M7.75 11.75C3.88659 11.75 0.75 14.8866 0.75 18.75H14.75C14.75 14.8866 11.6134 11.75 7.75 11.75V11.75"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default PersonalDetailsIcon;
