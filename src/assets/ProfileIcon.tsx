import type { SVGProps } from "react";
const ProfileIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={17}
    height={17}
    fill="none"
    {...props}
  >
    <path
      fill="currentColor"
      fillOpacity={0.6}
      fillRule="evenodd"
      d="M16.667 8.333A8.333 8.333 0 1 1 0 8.333a8.333 8.333 0 0 1 16.667 0Zm-5.834-2.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm-2.5 9.584a7.05 7.05 0 0 0 4.006-1.241c.503-.346.718-1.004.425-1.54-.606-1.111-1.856-1.803-4.43-1.803-2.576 0-3.826.692-4.432 1.803-.293.536-.078 1.194.425 1.54a7.05 7.05 0 0 0 4.006 1.24Z"
      clipRule="evenodd"
    />
  </svg>
);
export default ProfileIcon;
