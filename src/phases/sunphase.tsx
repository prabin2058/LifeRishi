import { COLORS } from "@/src/constants/color";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  RefreshControl,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";
import DaySelector from "../components/DaySelector";
import DropdownArrow from "../components/Dropedown";
import EmotionalPattern from "../components/EmotinalPattern";
import TargetIcon from "../components/icons/Icons";
import LifeIcon from "../components/icons/LifeIcon";
import InsightsCard from "../components/InsightsCard";

export default function App() {
  const router = useRouter();
  const [refreshing, setRefreshing] = React.useState(false);
  const size = 128;
  const strokeWidth = 9;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = 50;
  const safeProgress = Math.max(0, Math.min(progress, 100));

  const strokeDashoffset = circumference - (circumference * safeProgress) / 100;

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 800);
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" />

      {/* BACKGROUND */}
      <Svg
        style={{ position: "absolute", top: 0, left: 0, right: 0 }}
        width="100%"
        height={360}
        viewBox="0 0 390 360"
        preserveAspectRatio="none"
      >
        <Defs>
          <RadialGradient
            id="phaseTopGradient"
            cx="50%"
            cy="-18%"
            r="90%"
            fx="50%"
            fy="-18%"
          >
            <Stop offset="0%" stopColor={COLORS.sunphase} stopOpacity={1} />
            <Stop offset="100%" stopColor={COLORS.sunphase} stopOpacity={0} />
          </RadialGradient>

          <LinearGradient id="phaseTopBlend" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={COLORS.sunphase} stopOpacity={0.5} />
            <Stop offset="100%" stopColor={COLORS.sunphase} stopOpacity={0} />
          </LinearGradient>
        </Defs>

        <Rect width="390" height="360" fill="url(#phaseTopGradient)" />
        <Rect width="390" height="360" fill="url(#phaseTopBlend)" />
      </Svg>

      {/* CONTENT */}
      <SafeAreaView style={{ flex: 1, paddingHorizontal: 16 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#FA7D23"
              colors={["#FA7D23"]}
            />
          }
        >
          <View>
            {/* HEADER */}
            <View
              style={{
                marginTop: 8,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              {/* BACK */}
              <TouchableOpacity
                onPress={() => router.back()}
                style={{
                  width: 32,
                  height: 32,
                  justifyContent: "center",
                  alignItems: "flex-start",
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

              {/* TITLE */}
              <View style={{ flex: 1, alignItems: "center" }}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: 10,
                  }}
                >
                  <Text
                    style={{
                      fontFamily: "Outfit",
                      fontWeight: "400",
                      fontSize: 14,
                      lineHeight: 22,
                      color: "#00352B",
                    }}
                  >
                    Sun
                  </Text>

                  <View
                    style={{
                      width: 24,
                      height: 24,
                      alignItems: "center",
                      justifyContent: "center",
                      marginLeft: 4,
                    }}
                  >
                    <DropdownArrow />
                  </View>
                </TouchableOpacity>
              </View>

              {/* RIGHT SPACER */}
              <View style={{ width: 32, height: 32 }} />
            </View>

            {/* TITLE SECTION */}
            <View
              style={{
                width: "100%",
                marginTop: 16,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "300",
                  fontSize: 12,
                  lineHeight: 19,
                  textTransform: "uppercase",
                  textAlign: "center",
                  color: "#053B3A",
                }}
              >
                Sun Mahadasha
              </Text>

              <Text
                style={{
                  fontFamily: "Urbanist",
                  fontWeight: "800",
                  fontStyle: "italic",
                  fontSize: 22,
                  lineHeight: 28,
                  textAlign: "center",
                  color: "#053B3A",
                  marginTop: 2,
                }}
              >
                Expansion &amp; Responsibility
              </Text>
            </View>

            {/* DATE ROW (SVG + TEXT SAME LINE FIXED) */}
            <View
              style={{
                marginTop: 12,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                alignSelf: "center",
              }}
            >
              {/* ICON */}
              <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
                <Path
                  d="M12.6667 2.66667H3.33333C2.59695 2.66667 2 3.26363 2 4.00001V13.3333C2 14.0697 2.59695 14.6667 3.33333 14.6667H12.6667C13.403 14.6667 14 14.0697 14 13.3333V4.00001C14 3.26363 13.403 2.66667 12.6667 2.66667Z"
                  stroke="#565656"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M10.6666 1.33333V3.99999"
                  stroke="#565656"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M5.33337 1.33333V3.99999"
                  stroke="#565656"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M2 6.66667H14"
                  stroke="#565656"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>

              {/* GAP */}
              <View style={{ width: 6 }} />

              {/* TEXT */}
              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "300",
                  fontSize: 12,
                  lineHeight: 19,
                  color: "#8C8F8C",
                }}
              >
                01/02/2021 — 01/08/2028
              </Text>
            </View>

            <View
              style={{
                marginTop: 22,
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: 18,
                paddingVertical: 14,
              }}
            >
              <View
                style={{
                  width: size,
                  height: size,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Svg width={size} height={size}>
                  <Circle
                    stroke="#F1F3F2"
                    fill="none"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                  />

                  <Circle
                    stroke="#F07A2B"
                    fill="none"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    rotation={-90}
                    originX={size / 2}
                    originY={size / 2}
                  />
                </Svg>

                <View style={{ position: "absolute", alignItems: "center" }}>
                  <Text
                    style={{
                      fontFamily: "Outfit",
                      fontWeight: "800", // ExtraBold
                      fontSize: 26,
                      lineHeight: 31,
                      textAlign: "center",
                      includeFontPadding: false,
                    }}
                  >
                    {safeProgress}%
                  </Text>
                  <Text
                    style={{
                      marginTop: -2,
                      fontFamily: "Outfit",
                      fontSize: 11,
                      lineHeight: 14,
                      fontWeight: "400",
                      color: "#6E7A78",
                    }}
                  >
                    Complete
                  </Text>
                </View>
              </View>

              <Text
                style={{
                  marginTop: 14,
                  width: 361,
                  height: 42,
                  opacity: 1,
                  transform: [{ rotate: "0deg" }],
                  textAlign: "center",
                  textAlignVertical: "center",
                  color: "#003B36",
                  fontFamily: "Outfit",
                  fontSize: 16,
                  fontWeight: "400", // Regular
                  fontStyle: "normal",
                  lineHeight: 21,
                  letterSpacing: 0,
                  includeFontPadding: false,
                }}
              >
                “This phase amplified hunger for progress. Awareness helped you
                choose.”
              </Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <DaySelector />
            </View>
          </View>
          <View style={{ alignItems: "center", marginTop: 30 }}>
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "300", // Light
                  fontSize: 11, // Figma: 11px
                  lineHeight: 17, // Figma: 17px
                  letterSpacing: 0, // 0%
                  textAlign: "center", // horizontal centering
                  textAlignVertical: "center", // vertical-align middle
                  color: "#053B3A",
                  textTransform: "uppercase", // optional: keep if Figma uses uppercase
                }}
              >
                Mercury Antardasha
              </Text>

              <Text
                style={{
                  fontFamily: "Urbanist",
                  fontWeight: "800", // Extra Bold
                  fontStyle: "italic", // Italic
                  fontSize: 20, // Figma: 20px
                  lineHeight: 20, // 100% of font size → 20px
                  letterSpacing: 0, // 0%
                  textAlign: "center", // horizontal centering
                  textAlignVertical: "center", // vertical-align middle
                  color: "#053B3A",
                }}
              >
                Calm &amp; Focused
              </Text>
            </View>

            <View
              style={{
                marginTop: 12,
                width: 79,
                height: 3,
                opacity: 1,
              }}
            >
              <Svg width={79} height={3} viewBox="0 0 79 3" fill="none">
                <Path
                  d="M1.5 1.5H77.5"
                  stroke="#FA7D23"
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              </Svg>
            </View>

            <View
              style={{
                marginTop: 13,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: 19, // match Figma height
                gap: 6, // spacing between icon & text (RN 0.71+)
              }}
            >
              <Feather name="clock" size={14} color="#053B3A" />
              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "400", // Regular
                  fontSize: 12, // match Figma
                  lineHeight: 19, // match Figma
                  letterSpacing: 0, // 0%
                  textAlign: "center", // horizontal center
                  color: "#053B3A",
                  textAlignVertical: "center", // vertical-align middle
                }}
              >
                01/02/2023 — 01/08/2025
              </Text>
            </View>
          </View>
          <View
            style={{
              marginTop: 12,
              width: "100%",
              height: 71, // updated to match Figma
              borderRadius: 20, // updated
              borderWidth: 0.2, // subtle border
              borderColor: "#F6B079",
              backgroundColor: "#FFFFFF", // optional if card has bg
              paddingTop: 14,
              paddingRight: 24,
              paddingBottom: 18,
              paddingLeft: 24,
              justifyContent: "flex-start", // stack texts top to bottom
            }}
          >
            <View
              style={{
                width: 291, // optional container width
                height: 14, // container height

                justifyContent: "center", // vertical align
              }}
            >
              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "300",
                  fontSize: 10,
                  lineHeight: 12,
                  color: "#757575",
                  textTransform: "uppercase",
                }}
              >
                Active Lesson
              </Text>
            </View>
            <View style={{ width: 313, height: 24, justifyContent: "center" }}>
              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "500",
                  fontSize: 16,
                  lineHeight: 24,
                  color: "#F27E1E",
                }}
              >
                Change ambition, desire & disruption.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/(tabs)/phase",
                params: { view: "sunphase" },
              })
            }
            activeOpacity={0.8}
            style={{
              marginTop: 12,
              width: "100%",
              height: 45,
              borderRadius: 1000,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Svg width={15} height={15} viewBox="0 0 15 15" fill="none">
              <Path
                d="M7.21671 13.8833C10.8986 13.8833 13.8834 10.8986 13.8834 7.21665C13.8834 3.53476 10.8986 0.549988 7.21671 0.549988C3.53482 0.549988 0.550049 3.53476 0.550049 7.21665C0.550049 10.8986 3.53482 13.8833 7.21671 13.8833Z"
                stroke="#757575"
                strokeWidth={1.1}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Path
                d="M7.21667 4.55V7.21667"
                stroke="#757575"
                strokeWidth={1.1}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Path
                d="M7.21667 9.8833H7.22333"
                stroke="#757575"
                strokeWidth={1.1}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
            <Text
              style={{
                fontFamily: "Outfit",
                fontWeight: "400",
                fontSize: 14,
                lineHeight: 20,
                color: "#757575",
              }}
            >
              Why it Mattered
            </Text>
          </TouchableOpacity>
          <View style={{ marginTop: 32, width: "100%" }}>
            <InsightsCard />
          </View>

          <View style={{ marginTop: 22 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
              }}
            >
              <LifeIcon color="#00BA95" size={14} />

              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "300",
                  fontSize: 13,
                  lineHeight: 18,
                  letterSpacing: 0.6,
                  color: "#757575",
                }}
              >
                KEY LESSONS EXPERIENCED
              </Text>
            </View>

            <View
              style={{
                marginTop: 14,
                flexDirection: "row",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              <View
                style={{
                  flex: 1,
                  minHeight: 34,
                  borderRadius: 18,
                  backgroundColor: "#F1F6F6",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingHorizontal: 8,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Outfit",
                    fontWeight: "400",
                    fontSize: 11,
                    lineHeight: 16,
                    color: "#00BA95",
                  }}
                >
                  Restlessness
                </Text>
              </View>

              <View
                style={{
                  flex: 1,
                  minHeight: 34,
                  borderRadius: 18,
                  backgroundColor: "#F1F6F6",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingHorizontal: 8,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Outfit",
                    fontWeight: "400",
                    fontSize: 11,
                    lineHeight: 16,
                    color: "#00BA95",
                  }}
                >
                  Rapid Learning
                </Text>
              </View>

              <View
                style={{
                  flex: 1,
                  minHeight: 34,
                  borderRadius: 18,
                  backgroundColor: "#F1F6F6",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingHorizontal: 8,
                }}
              >
                <Text
                  style={{
                    fontFamily: "Outfit",
                    fontWeight: "400",
                    fontSize: 11,
                    lineHeight: 16,
                    color: "#00BA95",
                  }}
                >
                  Shifts
                </Text>
              </View>
            </View>
          </View>

          <View style={{ marginTop: 22 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
              }}
            >
              <LifeIcon color="#00BA95" size={14} />

              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "300",
                  fontSize: 13,
                  lineHeight: 18,
                  letterSpacing: 0.6,
                  color: "#757575",
                }}
              >
                WHAT THIS PHASE TRAINED IN YOU
              </Text>
            </View>

            <View
              style={{
                marginTop: 12,
                flexDirection: "row",
                gap: 10,
              }}
            >
              <View
                style={{
                  flex: 1,
                  minHeight: 66,
                  borderRadius: 14,
                  backgroundColor: "#F5F2EE",
                  paddingHorizontal: 20,
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                <TargetIcon color="#FA7D23" size={16} />

                <Text
                  style={{
                    fontFamily: "Outfit",
                    fontWeight: "500",
                    fontSize: 16,
                    lineHeight: 21,
                    color: "#FA7D23",
                  }}
                >
                  Adaptability
                </Text>
              </View>

              <View
                style={{
                  flex: 1,
                  minHeight: 66,
                  borderRadius: 14,
                  backgroundColor: "#F5F2EE",
                  paddingHorizontal: 20,
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                <TargetIcon color="#FA7D23" size={16} />

                <Text
                  style={{
                    fontFamily: "Outfit",
                    fontWeight: "500",
                    fontSize: 16,
                    lineHeight: 21,
                    color: "#FA7D23",
                  }}
                >
                  Ambition
                </Text>
              </View>
            </View>

            <View
              style={{
                marginTop: 10,
                minHeight: 66,
                borderRadius: 14,
                backgroundColor: "#F5F2EE",
                paddingHorizontal: 20,
                justifyContent: "center",
                gap: 6,
              }}
            >
              <TargetIcon color="#FA7D23" size={16} />

              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "500",
                  fontSize: 16,
                  lineHeight: 21,
                  color: "#FA7D23",
                }}
              >
                Innovation
              </Text>
            </View>
          </View>
          <View style={{ marginTop: 32, width: "100%" }}>
            <EmotionalPattern />
          </View>

          <View
            style={{
              marginTop: 32,
              marginBottom: 120,
              width: "100%",
              height: 70,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
            }}
          >
            <TouchableOpacity
              activeOpacity={0.8}
              style={{
                width: 58,
                height: 58,
                borderRadius: 29,
                borderWidth: 1,
                borderColor: "#DADADA",
                backgroundColor: "#F2F2F2",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Feather name="chevron-left" size={26} color="#BDBDBD" />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={{
                width: 58,
                height: 58,
                borderRadius: 29,
                backgroundColor: "#FAA61F",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Feather name="chevron-right" size={26} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 220,
          overflow: "hidden",
        }}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 390 220"
          preserveAspectRatio="none"
        >
          <Defs>
            <LinearGradient id="bottomSurfaceFade" x1="0" y1="0" x2="0" y2="1">
              <Stop
                offset="0%"
                stopColor={COLORS.Buttonsurface}
                stopOpacity={0}
              />
              <Stop
                offset="35%"
                stopColor={COLORS.Buttonsurface}
                stopOpacity={0.4}
              />
              <Stop
                offset="70%"
                stopColor={COLORS.Buttonsurface}
                stopOpacity={0.85}
              />
              <Stop
                offset="100%"
                stopColor={COLORS.Buttonsurface}
                stopOpacity={1}
              />
            </LinearGradient>
          </Defs>
          <Rect
            x="0"
            y="0"
            width="390"
            height="220"
            fill="url(#bottomSurfaceFade)"
          />
        </Svg>
      </View>
    </View>
  );
}
