import React from "react";
import Svg, { Path, Circle } from "react-native-svg";

type Props = {
  color?: string;
  size?: number;
};

export default function LifeIcon({
  color = "#00BA95",
  size = 22,
}: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 22 22" fill="none">
      
      {/* Outer Circle */}
      <Circle
        cx="11"
        cy="11"
        r="10" // keeps nice padding inside 22
        stroke={color}
        strokeWidth={1}
      />

      {/* Inner Shape */}
      <Path
        d="M8.28291 0.0424768L0.267944 3.58095C-0.181939 3.7872 -0.0306889 4.46912 0.464311 4.46912H4.29712C4.34271 4.46912 4.38642 4.48722 4.41866 4.51946C4.45089 4.55169 4.469 4.59541 4.469 4.64099V8.47295C4.469 8.96795 5.1565 9.11748 5.36189 8.66888L8.89478 0.654352C8.93433 0.568717 8.94665 0.473013 8.9301 0.380151C8.91355 0.287289 8.86891 0.201738 8.80222 0.13504C8.73552 0.0683422 8.64997 0.0237062 8.55711 0.00715425C8.46424 -0.00939766 8.36854 0.00293102 8.28291 0.0424768Z"
        fill={color}
        transform="translate(6.5 6.5)" // centered for 22 canvas
      />
    </Svg>
  );
}