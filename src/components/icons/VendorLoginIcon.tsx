import { SVGProps } from "react";
const VendorIcon = (props: SVGProps<SVGSVGElement>) => {
  return (
    <svg width="80" height="81" viewBox="0 0 80 81" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_d_577_54)">
        <circle cx="43" cy="36" r="36" fill="#FA942E" />
        <path
          d="M28.2273 49.4141C27.1667 48.3568 26.6364 47.0729 26.6364 45.5625H23V25.625C23 24.6281 23.3561 23.7747 24.0682 23.0648C24.7803 22.3549 25.6364 22 26.6364 22H52.0909V29.25H57.5455L63 36.5V45.5625H59.3636C59.3636 47.0729 58.8333 48.3568 57.7727 49.4141C56.7121 50.4714 55.4242 51 53.9091 51C52.3939 51 51.1061 50.4714 50.0455 49.4141C48.9848 48.3568 48.4545 47.0729 48.4545 45.5625H37.5455C37.5455 47.0729 37.0152 48.3568 35.9545 49.4141C34.8939 50.4714 33.6061 51 32.0909 51C30.5758 51 29.2879 50.4714 28.2273 49.4141ZM33.3864 46.8539C33.7348 46.5065 33.9091 46.076 33.9091 45.5625C33.9091 45.049 33.7348 44.6185 33.3864 44.2711C33.0379 43.9237 32.6061 43.75 32.0909 43.75C31.5758 43.75 31.1439 43.9237 30.7955 44.2711C30.447 44.6185 30.2727 45.049 30.2727 45.5625C30.2727 46.076 30.447 46.5065 30.7955 46.8539C31.1439 47.2013 31.5758 47.375 32.0909 47.375C32.6061 47.375 33.0379 47.2013 33.3864 46.8539ZM55.2045 46.8539C55.553 46.5065 55.7273 46.076 55.7273 45.5625C55.7273 45.049 55.553 44.6185 55.2045 44.2711C54.8561 43.9237 54.4242 43.75 53.9091 43.75C53.3939 43.75 52.9621 43.9237 52.6136 44.2711C52.2652 44.6185 52.0909 45.049 52.0909 45.5625C52.0909 46.076 52.2652 46.5065 52.6136 46.8539C52.9621 47.2013 53.3939 47.375 53.9091 47.375C54.4242 47.375 54.8561 47.2013 55.2045 46.8539ZM52.0909 38.3125H59.8182L55.7273 32.875H52.0909V38.3125Z"
          fill="white"
        />
      </g>
      <defs>
        <filter
          id="filter0_d_577_54"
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
          <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_577_54" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_577_54"
            result="shape"
          />
        </filter>
      </defs>
    </svg>
  );
};

export default VendorIcon;
