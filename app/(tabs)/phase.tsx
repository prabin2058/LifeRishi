import React from "react";
import { StatusBar } from "expo-status-bar";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { Feather } from "@expo/vector-icons";

const days = [
  { label: "Su", active: true },
  { label: "Mo" },
  { label: "Ma" },
  { label: "Ra" },
  { label: "Ju" },
  { locked: true },
  { locked: true },
  { locked: true },
];

const PhaseItem = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" backgroundColor="transparent" translucent />

      <View
        style={{
          width: 124,
          height: 25,
          position: "absolute",
          top: 54,
          left: 134,
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          opacity: 1,
        }}
      >
        <View
          style={{
            width: 18,
            height: 18,
            opacity: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Svg width={18} height={18} viewBox="0 0 20 20" fill="none">
            <Path
              d="M0.849976 5.85H18.85M0.849976 13.85H18.85M5.34998 0.849998V18.85M14.35 0.849998V18.85"
              stroke="#111827"
              strokeWidth={1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>

        <Text
          style={{
            fontFamily: "Outfit",
            fontWeight: "600",
            fontSize: 18,
            lineHeight: 25,
            letterSpacing: 0,
            textAlign: "center",
            color: "#111827",
          }}
        >
          My Journey
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{
          marginTop: 107,
          paddingLeft: 16,
        }}
        contentContainerStyle={{
          alignItems: "center",
          gap: 8,
          paddingRight: 16,
        }}
      >
        {days.map((day, index) => {
          const active = !!day.active;
          const locked = !!day.locked;

          return (
            <View
              key={index}
              style={{
                width: 44,
                height: 44,
                top: 1,
                left: 1,
                transform: [{ rotate: "0deg" }],
                opacity: 1,
                borderRadius: 22,
                borderWidth: 0.35,
                borderColor: "#F6B079",
                backgroundColor: "#FDF0D4",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {locked ? (
                <Feather name="lock" size={18} color="#8A4B20" />
              ) : (
                <Text
                  style={{
                    fontSize: 36,
                    fontWeight: "700",
                    lineHeight: 44,
                    color: active ? "#F27E1E" : "#8A4B20",
                    marginTop: -3,
                  }}
                >
                  {day.label}
                </Text>
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

export default PhaseItem;
