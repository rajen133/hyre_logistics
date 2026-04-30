import { SVGProps } from "react";
const ReviewIcon = (SVGProps: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...SVGProps}
    >
      <path
        d="M6.75 9.806L8.75 11.806L12.75 7.806M18.368 3.79C15.2061 3.95792 12.1067 2.86461 9.75 0.75C7.39327 2.86461 4.2939 3.95792 1.132 3.79C0.877537 4.77511 0.749177 5.78855 0.750004 6.806C0.750004 12.397 4.574 17.096 9.75 18.428C14.926 17.096 18.75 12.398 18.75 6.806C18.75 5.764 18.617 4.754 18.368 3.79Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default ReviewIcon;
