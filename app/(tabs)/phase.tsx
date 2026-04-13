import { COLORS } from "@/src/constants/color";
import SunPhase from "@/src/phases/sunphase";
import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";
import DaySelector from "../../src/components/DaySelector";
import Footer from "../../src/components/Footer";

const days = [
  { label: "Su", title: "Sun Mahadasha", color: COLORS.sunphase },
  { label: "Mo", title: "Moon Mahadasha", color: COLORS.Mooncolor },
  { label: "Ma", title: "Mars Mahadasha", color: COLORS.Marscolor },
  { label: "Ra", title: "Rahu Mahadasha", color: COLORS.Rahucolor },
  { label: "Ju", title: "Jupiter Mahadasha", color: COLORS.Jupitercolor },
  { locked: true },
  { locked: true },
  { locked: true },
];

const PhaseItem = () => {
  const { view } = useLocalSearchParams<{ view?: string }>();
  const isSunPhaseView = view === "sunphase";
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const insets = useSafeAreaInsets();
  const activeDay = days[selectedDayIndex];
  const activeDayColor =
    !activeDay?.locked && activeDay?.color ? activeDay.color : COLORS.sunphase;
  const phaseGradientColor = activeDayColor;
  const timelineButtonBg = activeDayColor;

  const activeTitle =
    !activeDay?.locked && activeDay?.title ? activeDay.title : "Sun Mahadasha";

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 800);
  };

  if (isSunPhaseView) {
    return <SunPhase />;
  }

  return (
    <SafeAreaView
      edges={["left", "right", "bottom"]}
      style={{ flex: 1, backgroundColor: COLORS.background }}
    >
      <StatusBar style="dark" backgroundColor="transparent" translucent />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#FA7D23"
            colors={["#FFBB57"]}
          />
        }
        contentContainerStyle={{
          paddingTop: insets.top + 25,
          paddingBottom: 0,
          paddingHorizontal: 16,
          position: "relative",
        }}
      >
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 360,
            overflow: "hidden",
          }}
        >
          <Svg
            width="100%"
            height="100%"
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
                <Stop
                  offset="0%"
                  stopColor={phaseGradientColor}
                  stopOpacity={1}
                />
                <Stop
                  offset="18%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0.97}
                />
                <Stop
                  offset="34%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0.9}
                />
                <Stop
                  offset="50%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0.78}
                />
                <Stop
                  offset="64%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0.62}
                />
                <Stop
                  offset="76%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0.44}
                />
                <Stop
                  offset="86%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0.26}
                />
                <Stop
                  offset="94%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0.1}
                />
                <Stop
                  offset="100%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0}
                />
              </RadialGradient>

              <LinearGradient id="phaseTopBlend" x1="0" y1="0" x2="0" y2="1">
                <Stop
                  offset="0%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0.5}
                />
                <Stop
                  offset="55%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0.14}
                />
                <Stop
                  offset="82%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0.05}
                />
                <Stop
                  offset="100%"
                  stopColor={phaseGradientColor}
                  stopOpacity={0}
                />
              </LinearGradient>
            </Defs>

            <Rect
              x="0"
              y="0"
              width="390"
              height="360"
              fill="url(#phaseTopGradient)"
            />
            <Rect
              x="0"
              y="0"
              width="390"
              height="360"
              fill="url(#phaseTopBlend)"
            />
          </Svg>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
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
          <Text
            style={{
              fontFamily: "Outfit",
              fontWeight: "600",
              fontSize: 18,
              lineHeight: 24,
              color: "#111827",
            }}
          >
            My Journey
          </Text>
        </View>
        <DaySelector
          days={days}
          selectedDayIndex={selectedDayIndex}
          onSelectDay={setSelectedDayIndex}
        />
        <View
          style={{
            marginTop: 18,
            width: "100%",
            alignItems: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              marginTop: 16,
              marginBottom: 16,
            }}
          >
            <Svg width={13} height={13} viewBox="0 0 15 15" fill="none">
              <Path
                d="M5.16303 4.34L6.04903 1.241C6.38103 0.0809984 8.02503 0.0809984 8.35703 1.241L9.24203 4.34C9.29806 4.53604 9.40312 4.71456 9.54729 4.85873C9.69146 5.0029 9.86999 5.10796 10.066 5.164L13.165 6.049C14.325 6.381 14.325 8.025 13.165 8.357L10.066 9.242C9.86999 9.29803 9.69146 9.40309 9.54729 9.54726C9.40312 9.69143 9.29806 9.86996 9.24203 10.066L8.35703 13.165C8.02503 14.325 6.38103 14.325 6.04903 13.165L5.16403 10.066C5.10799 9.86996 5.00293 9.69143 4.85876 9.54726C4.71459 9.40309 4.53606 9.29803 4.34003 9.242L1.24103 8.357C0.0810266 8.025 0.0810266 6.381 1.24103 6.049L4.34003 5.164C4.53606 5.10796 4.71459 5.0029 4.85876 4.85873C5.00293 4.71456 5.10799 4.53604 5.16403 4.34"
                fill="#FA7D23"
              />
            </Svg>
            <Text
              style={{
                fontFamily: "Urbanist",
                fontWeight: "500", // Medium
                fontStyle: "italic", // Italic
                fontSize: 11, // 11px
                lineHeight: 13, // match container height (100%)
                letterSpacing: 1.1, // 10% of font size → 1.1px
                textAlign: "center",
                textAlignVertical: "center", // vertical align middle
                includeFontPadding: false,
                textTransform: "uppercase",
                color: "#7A817F",
              }}
            >
              Your Current Active Life-Phase
            </Text>
          </View>
          <View
            style={{
              width: "100%",
              height: 49, // Figma height
              gap: 2, // spacing between the two texts (RN 0.71+)
              alignItems: "center", // center texts horizontally
              justifyContent: "center", // vertical centering within the View
            }}
          >
            <Text
              style={{
                marginTop: 12,
                width: "100%",
                height: 19,
                fontFamily: "Outfit",
                fontWeight: "300",
                fontSize: 12,
                lineHeight: 19,
                textTransform: "uppercase",
                textAlign: "center",
                textAlignVertical: "center",
                color: "#053B3A",
              }}
            >
              {activeTitle}
            </Text>

            <Text
              style={{
                marginTop: 2,
                width: "100%",
                height: 28, // match Figma height
                fontFamily: "Urbanist",
                fontWeight: "800", // Extra Bold
                fontStyle: "italic", // Italic
                fontSize: 22, // Figma: 22px
                lineHeight: 28, // Figma: 28px
                letterSpacing: 0, // 0%
                textAlign: "center", // horizontal centering
                textAlignVertical: "center", // vertical centering
                color: "#053B3A",
              }}
            >
              Expansion &amp; Responsibility
            </Text>
          </View>

          <Text
            style={{
              marginTop: 12,
              width: "100%",
              height: 19, // Figma height
              fontFamily: "Outfit",
              fontWeight: "300", // Light
              fontSize: 12, // 12px
              lineHeight: 19, // 19px
              letterSpacing: 0, // 0%
              textAlign: "center", // horizontal centering
              textAlignVertical: "center", // vertical-align middle
              color: "#8C8F8C",
            }}
          >
            01/02/2021 — 01/08/2028
          </Text>

          <Text
            style={{
              marginTop: 12,
              width: "100%",
              height: 42, // Figma height
              fontFamily: "Outfit",
              fontWeight: "400", // Regular
              fontSize: 15, // Figma: 15px
              lineHeight: 21, // Figma: 21px
              letterSpacing: 0, // 0%
              textAlign: "center", // horizontal centering
              textAlignVertical: "center", // vertical centering
              color: "#053B3A",
            }}
          >
            This chapter emphasizes growth through structure, discipline, and
            long-term commitment.
          </Text>
        </View>
        <View style={{ marginTop: 22, width: "100%", alignItems: "center" }}>
          <View
            style={{
              width: "100%",
              height: 43, // Figma height
              gap: 4, // spacing between the two texts (RN 0.71+)
              alignItems: "center", // center texts horizontally
              justifyContent: "center", // optional: vertical centering if needed
            }}
          >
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
            <Text
              style={{
                width: "100%",
                height: 24,
                fontFamily: "Outfit",
                fontWeight: "500", // Medium
                fontSize: 16, // match Figma
                lineHeight: 24, // match Figma
                letterSpacing: 0,
                color: "#F27E1E",
                textAlignVertical: "center", // vertical-align middle
              }}
            >
              Discipline &amp; Focus
            </Text>
          </View>

          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/(tabs)/phase",
                params: { view: "sunphase" },
              })
            }
          >
            <View
              style={{
                marginTop: 20,
                width: 361, // ✅ exact instead of "100%"
                height: 65,
                borderRadius: 1000,
                backgroundColor: timelineButtonBg,

                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",

                paddingVertical: 12,
                paddingHorizontal: 38,

                gap: 6, // ⚠️ only works RN 0.71+
              }}
            >
              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "600",
                  fontSize: 14,
                  lineHeight: 22,
                  color: "#FFFFFF",
                  textAlign: "center",
                  letterSpacing: 0,
                }}
              >
                View Full Timeline
              </Text>

              <View
                style={{
                  width: 20,
                  height: 20,
                  opacity: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Svg width={7} height={12} viewBox="0 0 7 12" fill="none">
                  <Path
                    d="M0.900024 10.9L5.90002 5.90002L0.900024 0.900024"
                    stroke="white"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>
            </View>
          </TouchableOpacity>

          <View
            style={{
              marginTop: 14,
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Feather name="info" size={16} color="#FA7D23" />
            <Text
              style={{
                fontFamily: "Outfit",
                fontWeight: "500", // ✅ Medium
                fontSize: 14, // ✅ fixed
                lineHeight: 22, // ✅ fixed
                color: "#FA7D23",

                textAlign: "center", // ✅ horizontal center
                letterSpacing: 0, // optional
              }}
            >
              How this is Calculated?
            </Text>
          </View>
        </View>
        <View
          style={{
            marginTop: 20,
            alignSelf: "center",
            width: "100%",
            height: 8,
            opacity: 1,
          }}
        >
          <Svg width="100%" height={8} viewBox="0 0 361 8" fill="none">
            <Rect x={120.5} y={0} width={32} height={8} rx={4} fill="#00BA95" />
            <Circle cx={160} cy={4} r={3.5} fill="#E6F8F4" />
            <Circle cx={171} cy={4} r={3.5} fill="#E6F8F4" />
            <Circle cx={182} cy={4} r={3.5} fill="#E6F8F4" />
            <Circle cx={193} cy={4} r={3.5} fill="#E6F8F4" />
            <Circle cx={204} cy={4} r={3.5} fill="#E6F8F4" />
            <Circle cx={215} cy={4} r={3.5} fill="#E6F8F4" />
            <Circle cx={226} cy={4} r={3.5} fill="#E6F8F4" />
            <Circle cx={237} cy={4} r={3.5} fill="#E6F8F4" />
          </Svg>
        </View>
        <View
          style={{
            marginTop: 52.75,
            width: "100%",
            height: 270,
            gap: 22,
            opacity: 1,
            alignSelf: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              position: "relative",
            }}
          >
            <View
              style={{
                flex: 1,
                height: 61,
                opacity: 1,
                paddingRight: 32,
              }}
            >
              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "600",
                  fontSize: 18,
                  lineHeight: 25,
                  color: "#053B3A",
                }}
              >
                Your Foundation
              </Text>
              <Text
                style={{
                  fontFamily: "Outfit",
                  fontWeight: "300",
                  fontSize: 13,
                  color: "#6F7B79",
                }}
              >
                Your natural strengths and growth patterns.
              </Text>
            </View>
            <View
              style={{
                width: 26,
                height: 26,
                opacity: 1,
                position: "absolute",
                right: 0,
                top: 0,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Svg width={11} height={6} viewBox="0 0 11 6" fill="none">
                <Path d="M0 0L5.41667 5.41667L10.8333 0H0Z" fill="#00352B" />
              </Svg>
            </View>
          </View>

          <Text
            style={{
              marginTop: 12,
              fontFamily: "Outfit",
              fontWeight: "400",
              fontSize: 14,
              lineHeight: 21,
              color: "#053B3A",
            }}
          >
            At your core, you are a soul that seeks deep connection and purpose.
            This is your subtle nature—regardless of what life throws at you,
            your intuition and resilience remain your constant anchors.
          </Text>

          <View
            style={{
              marginTop: 32,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 5,
            }}
          >
            <Text
              style={{
                fontFamily: "Outfit",
                fontWeight: "500", // Medium
                fontSize: 14, // ✅ fix (was 13)
                lineHeight: 22, // ✅ fix (was 13)
                color: "#FA7D23",

                textAlign: "center", // horizontal alignment

                // optional (only if inside fixed height container)
                textAlignVertical: "center",
              }}
            >
              View All
            </Text>
            <View
              style={{
                width: 22,
                height: 22,
                opacity: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Svg width={5} height={10} viewBox="0 0 5 10" fill="none">
                <Path
                  d="M0 9.16669L4.58333 4.58335L0 2.01464e-05L0 9.16669Z"
                  fill="#FA7D23"
                />
              </Svg>
            </View>
          </View>
        </View>
        <View
          style={{
            height: 180,
            marginHorizontal: -16,
            overflow: "hidden",
          }}
        >
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 390 180"
            preserveAspectRatio="none"
          >
            <Defs>
              <LinearGradient
                id="bottomSurfaceFade"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <Stop offset="0%" stopColor={activeDayColor} stopOpacity={0} />
                <Stop
                  offset="35%"
                  stopColor={activeDayColor}
                  stopOpacity={0.16}
                />
                <Stop
                  offset="70%"
                  stopColor={activeDayColor}
                  stopOpacity={0.3}
                />
                <Stop
                  offset="100%"
                  stopColor={activeDayColor}
                  stopOpacity={0.42}
                />
              </LinearGradient>
            </Defs>
            <Rect
              x="0"
              y="0"
              width="390"
              height="180"
              fill="url(#bottomSurfaceFade)"
            />
          </Svg>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 items-center">
        <Footer activeTab="phases" />
        <View
          className="absolute rounded-full bg-[#1f1f1f]"
          style={{
            width: 136,
            height: 6,
            bottom: 8,
            opacity: 0.95,
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default PhaseItem;

