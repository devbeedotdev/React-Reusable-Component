import type { SVGProps } from "react";
const BookIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={15}
    height={15}
    fill="none"
    {...props}
  >
    <path
      fill="currentColor"
      fillOpacity={0.95}
      d="M7.5 3.774 1.667 1.742v8.643l5.833 2.71v-9.32ZM2.193.09 7.5 1.938 12.807.09c.872-.304 1.816.19 2.108 1.102.056.177.085.363.085.55v8.643c0 .688-.387 1.312-.99 1.592L7.5 15 .99 11.977A1.747 1.747 0 0 1 0 10.385V1.742C0 .78.746 0 1.667 0c.179 0 .357.03.526.09Z"
    />
  </svg>
);
export default BookIcon;
