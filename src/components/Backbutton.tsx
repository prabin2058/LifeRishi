import React from "react";
import { TouchableOpacity } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useRouter } from "expo-router";

export default function BackIcon() {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.back()}
      style={{
        width: 32,
        height: 32,
        position: "absolute",
        top: 54,
        left: 16,
        justifyContent: "center",
        alignItems: "center",
        opacity: 1,
      }}
    >
      <Svg width={11} height={19} viewBox="0 0 11 19" fill="none">
        <Path
          d="M9.25 17.25L1.25 9.25L9.25 1.25"
          stroke="#00352B"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </TouchableOpacity>
  );
}