import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, Text, View } from "react-native";

type DayItemProps = {
  label?: string;
  locked: boolean;
  active: boolean;
  onPress: () => void;
};

export default function DayItem({
  label,
  locked,
  active,
  onPress,
}: DayItemProps) {
  const dayItemStyle = {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 0.35,
    borderColor: "#F6B079",
    backgroundColor: active ? "#FFFFFF" : "transparent",
    justifyContent: "center" as const,
    alignItems: "center" as const,
  };

  if (locked) {
    return (
      <View style={dayItemStyle}>
        <Feather name="lock" size={16} color="#8A4B20" />
      </View>
    );
  }

  return (
    <Pressable onPress={onPress} style={dayItemStyle}>
      <Text
        style={{
          width: active ? 18 : 19,
          height: active ? 24 : 21,
          position: "absolute",
          top: active ? 8 : 12,
          left: 13,
          fontFamily: "Outfit",
          fontWeight: active ? "700" : "500",
          fontSize: active ? 12 : 13,
          lineHeight: active ? 24 : 21,
          textAlign: "center",
          color: active ? "#F27E1E" : "#8A4B20",
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
