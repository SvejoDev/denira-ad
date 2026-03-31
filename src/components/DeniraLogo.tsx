import React from "react";
import { staticFile } from "remotion";
import { theme } from "../theme";

/** The geometric "D" icon only */
export const DeniraLogoIcon: React.FC<{ size?: number }> = ({
  size = 80,
}) => {
  return (
    <svg
      width={size}
      height={size * 0.944}
      viewBox="0 0 375 354"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M231.594 -0.0664062C253.207 -0.0664062 273.086 3.8125 290.73 10.8984L0.00390625 353.934L75.2656 -0.0664062H231.594ZM311.742 21.4844C360.363 51.5117 385.266 109.863 371.008 176.93C350.223 274.688 254.109 353.934 156.332 353.934H114.805L311.742 21.4883V21.4844Z"
        fill={theme.colors.primary}
      />
    </svg>
  );
};

/** Full logo: icon + "denira" wordmark */
export const DeniraLogoFull: React.FC<{ height?: number }> = ({
  height = 60,
}) => {
  return (
    <img
      src={staticFile("logos/logo-full.svg")}
      style={{ height }}
      alt=""
    />
  );
};
