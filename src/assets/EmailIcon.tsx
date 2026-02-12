import type { SVGProps } from "react";
const EmailIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={17}
    height={14}
    fill="none"
    {...props}
  >
    <path
      fill="#1F144D"
      fillOpacity={0.5}
      d="M15 0H1.667C.75 0 .008.75.008 1.667l-.008 10c0 .916.75 1.666 1.667 1.666H15c.917 0 1.667-.75 1.667-1.666v-10C16.667.75 15.917 0 15 0Zm0 3.333L8.333 7.5 1.667 3.333V1.667l6.666 4.166L15 1.667v1.666Z"
    />
  </svg>
);
export default EmailIcon;
