import React from "react";

export function NextjsLogo({ className = "h-5 w-auto text-white" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      height="29"
      viewBox="0 0 144 29"
      width="144"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_2310_134)">
        <path
          d="M95.2109 0.0114746H120.158V4.61598H110.262V28.8397H105.313V4.61598H95.2109V0.0114746Z"
          fill="currentColor"
        />
        <path
          d="M54.181 0.0117188V4.61623H34.1845V12.0235H50.2656V16.628H34.1845V24.2354H54.181V28.8399H29.2364V4.61623H29.2344V0.0117188H54.181Z"
          fill="currentColor"
        />
        <path
          d="M66.6396 0.0234375H60.1641L83.3579 28.8516H89.8523L78.2539 14.4475L89.8338 0.0454316L83.3579 0.0554389L75.0118 10.421L66.6396 0.0234375Z"
          fill="currentColor"
        />
        <path
          d="M73.2796 20.614L70.0367 16.582L60.1406 28.8721H66.6347L73.2796 20.614Z"
          fill="currentColor"
        />
        <path
          clipRule="evenodd"
          d="M29.4102 28.8383L6.18509 -0.00195312H0V28.8262H4.94808V6.16006L23.1941 28.8383H29.4102Z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </g>
      <defs>
        <clipPath id="clip0_2310_134">
          <rect fill="white" height="28.717" width="143.221" />
        </clipPath>
      </defs>
    </svg>
  );
}
