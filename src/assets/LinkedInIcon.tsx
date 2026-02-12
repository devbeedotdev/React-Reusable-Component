import type { SVGProps } from "react";
const LinkedInIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={15}
    height={15}
    fill="none"
    {...props}
  >
    <path
      fill="#0A66C2"
      d="M13.333 0A1.666 1.666 0 0 1 15 1.667v11.666A1.666 1.666 0 0 1 13.333 15H1.667A1.667 1.667 0 0 1 0 13.333V1.667A1.667 1.667 0 0 1 1.667 0h11.666Zm-.416 12.917V8.5A2.717 2.717 0 0 0 10.2 5.783c-.708 0-1.533.434-1.933 1.084v-.925H5.942v6.975h2.325V8.808a1.163 1.163 0 1 1 2.325 0v4.109h2.325ZM3.233 4.633a1.4 1.4 0 0 0 1.4-1.4 1.405 1.405 0 1 0-1.4 1.4Zm1.159 8.284V5.942H2.083v6.975h2.309Z"
    />
  </svg>
);
export default LinkedInIcon;
