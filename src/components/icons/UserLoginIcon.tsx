import { SVGProps } from "react";
const UserLoginIcon = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg width="80" height="81" viewBox="0 0 80 81" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_d_577_27)">
        <circle cx="43" cy="36" r="36" fill="black" />
        <path
          d="M37.35 33.65C35.7833 32.0833 35 30.2 35 28C35 25.8 35.7833 23.9167 37.35 22.35C38.9167 20.7833 40.8 20 43 20C45.2 20 47.0833 20.7833 48.65 22.35C50.2167 23.9167 51 25.8 51 28C51 30.2 50.2167 32.0833 48.65 33.65C47.0833 35.2167 45.2 36 43 36C40.8 36 38.9167 35.2167 37.35 33.65ZM27 52V46.4C27 45.2667 27.2917 44.225 27.875 43.275C28.4583 42.325 29.2333 41.6 30.2 41.1C32.2667 40.0667 34.3667 39.2917 36.5 38.775C38.6333 38.2583 40.8 38 43 38C45.2 38 47.3667 38.2583 49.5 38.775C51.6333 39.2917 53.7333 40.0667 55.8 41.1C56.7667 41.6 57.5417 42.325 58.125 43.275C58.7083 44.225 59 45.2667 59 46.4V52H27Z"
          fill="white"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_577_27"
          x="0"
          y="0"
          width="80"
          height="81"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dx="-3" dy="5" />
          <feGaussianBlur stdDeviation="2" />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_577_27" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_577_27"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};

export default UserLoginIcon;
