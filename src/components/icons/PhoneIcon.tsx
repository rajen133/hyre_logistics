import { SVGProps } from "react";
const PhoneIcon = (SVGProps: SVGProps<SVGSVGElement>) => {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M1 3C1 1.89617 1.89617 1 3 1H6.28C6.71024 1.00033 7.09204 1.27581 7.228 1.684L8.726 6.177C8.88291 6.64905 8.669 7.16467 8.224 7.387L5.967 8.517C7.07332 10.9655 9.03446 12.9267 11.483 14.033L12.613 11.776C12.8353 11.331 13.3509 11.1171 13.823 11.274L18.316 12.772C18.7245 12.9081 19.0001 13.2904 19 13.721V17C19 18.1038 18.1038 19 17 19H16C7.716 19 1 12.284 1 4V3V3"
        stroke="white"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};

export default PhoneIcon;
